import { whatsappNumber } from './contact'

/**
 * Envio dos pedidos dos formulários (contato, proposta e diagnóstico PNTP).
 *
 * 1. Abre o WhatsApp com a mensagem pronta (se houver número configurado).
 * 2. Manda o pedido para /api/contato (worker/index.js), que confere o Cloudflare Turnstile e
 *    envia o e-mail para a equipe.
 */
export const TURNSTILE_ON = !!import.meta.env.VITE_TURNSTILE_SITEKEY

/** O formulário tem a verificação do Turnstile respondida? */
export function verificacaoOk(form) {
  // Sem Turnstile configurado, ou se o script não carregou (ex.: bloqueador), não trava o envio:
  // o pedido ainda segue pelo WhatsApp.
  if (!TURNSTILE_ON || !window.turnstile) return true
  const campo = form.querySelector('[name="cf-turnstile-response"]')
  return !!(campo && campo.value)
}

/**
 * @returns {{ zap: string, envio: Promise<boolean> }} link do WhatsApp usado ('' se não houver)
 *   e a promessa do envio por e-mail (true se chegou).
 */
export function enviarPedido(form, assunto, linhas, campos) {
  const numero = whatsappNumber()
  const texto = linhas.filter(Boolean).join('\n')
  const zap = numero ? `https://wa.me/${numero}?text=${encodeURIComponent(texto)}` : ''
  if (zap) {
    try {
      window.open(zap, '_blank', 'noopener')
    } catch {
      // navegador bloqueou a janela: a tela de confirmação mostra o botão do WhatsApp
    }
  }

  const dados = new FormData(form)
  const envio = TURNSTILE_ON
    ? fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assunto,
          campos,
          token: dados.get('cf-turnstile-response') || '',
          botcheck: dados.get('botcheck') || '',
        }),
      })
        .then((r) => r.ok)
        .catch(() => false)
    : Promise.resolve(false)

  return { zap, envio }
}
