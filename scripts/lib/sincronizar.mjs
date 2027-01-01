// Copia os artigos do painel (textos e fotos) para dentro do projeto.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import sanitizeHtml from 'sanitize-html'
import { RAIZ, api } from './config.mjs'

const PASTA_DADOS = path.join(RAIZ, 'src/data/blog')
const PASTA_TEXTOS = path.join(PASTA_DADOS, 'artigos')
const PASTA_FOTOS = path.join(RAIZ, 'public/blog')
const UUID = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}'
const LARGURAS = { cartao: 'width=720&format=webp', artigo: 'width=1280&format=webp' }
/** Prévia do link no WhatsApp e nas redes */
const COMPARTILHAR = 'width=1200&height=630&fit=cover&format=jpg'

/** "2026-12-23T19:30:00" no horário de Brasília. */
function agora() {
  return new Date()
    .toLocaleString('sv-SE', { timeZone: 'America/Fortaleza' })
    .replace(' ', 'T')
}

export function criarSlug(titulo) {
  return (
    titulo
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80)
      .replace(/-+$/, '') || 'artigo'
  )
}

function gravarSeMudou(arquivo, conteudo) {
  if (existsSync(arquivo) && readFileSync(arquivo, 'utf8') === conteudo) return
  writeFileSync(arquivo, conteudo)
}

export async function sincronizar(config, { permitirVazio = false } = {}) {
  mkdirSync(PASTA_TEXTOS, { recursive: true })
  mkdirSync(PASTA_FOTOS, { recursive: true })

  const momento = agora()
  const todas = await api(config, '/items/artigos?limit=-1&fields=*&sort=-data_publicacao,-id')

  // Primeira publicação: grava no Directus a data e o endereço, para não mudarem depois.
  const usados = new Set(todas.map((n) => n.slug).filter(Boolean))
  for (const n of todas) {
    if (n.status !== 'publicado') continue
    const mudancas = {}
    if (!n.data_publicacao) mudancas.data_publicacao = momento
    // Um endereço digitado à mão também é normalizado: ele vira nome de arquivo.
    if (!n.slug || n.slug !== criarSlug(n.slug)) {
      const base = criarSlug(n.slug || n.titulo)
      let slug = base
      for (let i = 2; usados.has(slug); i++) slug = `${base}-${i}`
      usados.add(slug)
      mudancas.slug = slug
    }
    if (Object.keys(mudancas).length) {
      await api(config, `/items/artigos/${n.id}`, { method: 'PATCH', body: mudancas })
      Object.assign(n, mudancas)
    }
  }

  const artigos = todas
    .filter((n) => n.status === 'publicado' && n.data_publicacao <= momento)
    .sort((a, b) => b.data_publicacao.localeCompare(a.data_publicacao) || b.id - a.id)

  if (!artigos.length && !permitirVazio) {
    throw new Error(
      'Nenhum artigo publicado no painel. Parei para não apagar os do site. ' +
        'Se for isso mesmo, rode: bun run publicar --permitir-vazio',
    )
  }

  const fotosEmUso = new Set(['.gitkeep'])

  async function baixarFoto(id, medida) {
    const { modified_on, uploaded_on } = await api(
      config,
      `/files/${id}?fields=modified_on,uploaded_on`,
    )
    // A versão no nome faz o navegador buscar a foto nova se ela for trocada no painel.
    const versao = Date.parse(modified_on || uploaded_on).toString(36)
    const [, largura, formato] = medida.match(/width=(\d+).*format=(\w+)/)
    const arquivo = `${id}-${versao}-${largura}.${formato}`
    if (!existsSync(path.join(PASTA_FOTOS, arquivo))) {
      const resposta = await api(
        config,
        `/assets/${id}?${medida}&withoutEnlargement=true&quality=78`,
        { bruto: true },
      )
      writeFileSync(path.join(PASTA_FOTOS, arquivo), Buffer.from(await resposta.arrayBuffer()))
    }
    fotosEmUso.add(arquivo)
    return `/blog/${arquivo}`
  }

  const lista = []
  const textosEmUso = new Set()

  for (const n of artigos) {
    try {
      let html = n.texto || ''
      const ids = new Set(
        [...html.matchAll(new RegExp(`<img[^>]+/assets/(${UUID})`, 'gi'))].map((m) => m[1]),
      )
      const locais = new Map()
      for (const id of ids) locais.set(id, await baixarFoto(id, LARGURAS.artigo))

      html = sanitizeHtml(html, {
        allowedTags: [
          'p', 'br', 'h2', 'h3', 'h4', 'strong', 'b', 'em', 'i', 'u', 's', 'ul', 'ol', 'li',
          'blockquote', 'a', 'img', 'figure', 'figcaption', 'hr',
          'table', 'thead', 'tbody', 'tr', 'th', 'td',
        ],
        allowedAttributes: {
          a: ['href', 'target', 'rel'],
          img: ['src', 'alt', 'loading'],
        },
        transformTags: {
          a: (tag, a) => ({
            tagName: tag,
            attribs: /^https?:/i.test(a.href || '')
              ? { href: a.href, target: '_blank', rel: 'noopener noreferrer' }
              : { href: a.href || '' },
          }),
          img: (tag, a) => {
            const id = (a.src || '').match(new RegExp(`/assets/(${UUID})`, 'i'))?.[1]
            return {
              tagName: tag,
              attribs: { src: locais.get(id) || a.src || '', alt: a.alt || '', loading: 'lazy' },
            }
          },
        },
      })

      const palavras = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
      const item = {
        slug: n.slug,
        titulo: n.titulo,
        resumo: n.resumo || '',
        categoria: n.categoria,
        autor: n.autor || 'Delta.io',
        data: n.data_publicacao,
        minutos: Math.max(1, Math.round(palavras / 200)),
      }
      if (n.foto) {
        item.foto = {
          cartao: await baixarFoto(n.foto, LARGURAS.cartao),
          capa: await baixarFoto(n.foto, LARGURAS.artigo),
          compartilhar: await baixarFoto(n.foto, COMPARTILHAR),
          alt: n.foto_descricao || '',
        }
      }

      gravarSeMudou(
        path.join(PASTA_TEXTOS, `${n.slug}.json`),
        JSON.stringify({ html }, null, 2) + '\n',
      )
      textosEmUso.add(`${n.slug}.json`)
      lista.push(item)
    } catch (erro) {
      throw new Error(`Erro no artigo "${n.titulo}": ${erro.message}`, { cause: erro })
    }
  }

  gravarSeMudou(path.join(PASTA_DADOS, 'artigos.json'), JSON.stringify(lista, null, 2) + '\n')

  // Só depois que tudo deu certo: remove o que saiu do ar.
  for (const f of readdirSync(PASTA_TEXTOS)) {
    if (!textosEmUso.has(f)) rmSync(path.join(PASTA_TEXTOS, f))
  }
  for (const f of readdirSync(PASTA_FOTOS)) {
    if (!fotosEmUso.has(f)) rmSync(path.join(PASTA_FOTOS, f))
  }
  return lista.length
}
