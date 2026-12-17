/**
 * Worker do site da Delta.io.
 *
 * - /api/contato: recebe os pedidos dos formulários, confere o Cloudflare Turnstile e envia o
 *   pedido por e-mail (Cloudflare Email Service, binding EMAIL).
 * - Todo o resto: arquivos do site (binding ASSETS), com fallback de página única.
 *
 * Configuração (wrangler.jsonc e painel da Cloudflare):
 * - vars CONTACT_TO: e-mail que recebe os pedidos (precisa ser um endereço de destino verificado)
 * - vars CONTACT_FROM: remetente, num domínio com Email Sending ativado (ex.: site@deltaio.com.br)
 * - secret TURNSTILE_SECRET: chave secreta do Turnstile (wrangler secret put TURNSTILE_SECRET)
 */

const MAX_BODY = 20_000
const LIMITES = { curto: 200, longo: 4000 }

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/contato') return contato(request, env)
    return env.ASSETS.fetch(request)
  },
}

async function contato(request, env) {
  if (request.method !== 'POST') return json({ ok: false, erro: 'Método não permitido.' }, 405)

  // Só aceita envios vindos do próprio site
  const origin = request.headers.get('Origin')
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json({ ok: false, erro: 'Origem não permitida.' }, 403)
  }

  const raw = await request.text()
  if (raw.length > MAX_BODY) return json({ ok: false, erro: 'Pedido grande demais.' }, 413)
  let dados
  try {
    dados = JSON.parse(raw)
  } catch {
    return json({ ok: false, erro: 'Dados inválidos.' }, 400)
  }

  // Campo escondido preenchido = robô. Responde "ok" para não dar pistas.
  if (dados.botcheck) return json({ ok: true })

  // Cloudflare Turnstile
  if (!env.TURNSTILE_SECRET) return json({ ok: false, erro: 'Verificação não configurada.' }, 500)
  const { valido, codigos } = await verificarTurnstile(
    String(dados.token || ''),
    env.TURNSTILE_SECRET,
    request.headers.get('CF-Connecting-IP'),
  )
  if (!valido) {
    console.error('Turnstile recusou a verificação', codigos)
    return json(
      { ok: false, erro: 'Não foi possível confirmar que você não é um robô.', codigos },
      400,
    )
  }

  const campos = limpar(dados.campos)
  if (!campos.nome || !(campos.email || campos.telefone)) {
    return json({ ok: false, erro: 'Informe o nome e um e-mail ou telefone.' }, 400)
  }

  const assunto = texto(dados.assunto, LIMITES.curto) || 'Novo pedido pelo site'
  const linhas = Object.entries(campos).filter(([, v]) => v)
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campos.email || '')

  try {
    await env.EMAIL.send({
      from: { email: env.CONTACT_FROM, name: 'Site Delta.io' },
      to: env.CONTACT_TO,
      ...(emailValido ? { replyTo: campos.email } : {}),
      subject: assunto,
      text: `${assunto}\n\n${linhas.map(([k, v]) => `${rotulo(k)}: ${v}`).join('\n')}\n`,
      html: `<h2 style="font-family:sans-serif">${escapar(assunto)}</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${linhas
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 12px 6px 0;color:#475569;vertical-align:top"><b>${escapar(rotulo(k))}</b></td><td style="padding:6px 0;white-space:pre-wrap">${escapar(v)}</td></tr>`,
        )
        .join('')}</table>`,
    })
  } catch (e) {
    console.error('Falha ao enviar o pedido por e-mail', e?.code, e?.message)
    return json(
      { ok: false, erro: 'Não foi possível enviar agora. Tente de novo em instantes.' },
      502,
    )
  }

  return json({ ok: true })
}

async function verificarTurnstile(token, secret, ip) {
  if (!token) return { valido: false, codigos: ['sem-token'] }
  const form = new FormData()
  form.append('secret', secret)
  form.append('response', token)
  if (ip) form.append('remoteip', ip)
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: form,
    })
    const out = await r.json()
    return { valido: out.success === true, codigos: out['error-codes'] || [] }
  } catch {
    return { valido: false, codigos: ['falha-siteverify'] }
  }
}

const ROTULOS = {
  nome: 'Nome',
  publico: 'Público',
  organizacao: 'Empresa / órgão',
  instituicao: 'Instituição',
  municipio: 'Município',
  cargo: 'Cargo / setor',
  servico: 'Serviço',
  email: 'E-mail',
  telefone: 'Telefone',
  portal: 'Portal',
  selo: 'Selo desejado',
  mensagem: 'Mensagem',
}
const rotulo = (k) => ROTULOS[k] || k

function limpar(campos) {
  const out = {}
  if (!campos || typeof campos !== 'object') return out
  for (const k of Object.keys(ROTULOS)) {
    out[k] = texto(campos[k], k === 'mensagem' ? LIMITES.longo : LIMITES.curto)
  }
  return out
}

function texto(v, max) {
  return (
    String(v ?? '')
      // oxlint-disable-next-line no-control-regex -- remove caracteres de controle
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
      .trim()
      .slice(0, max)
  )
}

function escapar(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}
