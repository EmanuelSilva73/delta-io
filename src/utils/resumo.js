/**
 * Resumo automático de um texto (HTML do editor ou markdown): remove a marcação e
 * corta em ~160 caracteres sem quebrar palavra, terminando com "…".
 * Usado nos cards do blog e na meta description dos artigos — fonte única.
 */
const ENTITIES = { '&nbsp;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" }

export function textoPuro(conteudo = '') {
  if (typeof conteudo !== 'string') return ''
  return conteudo
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<\/(p|div|h[1-6]|li|br|blockquote)>|<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&(nbsp|amp|lt|gt|quot|#39);/g, (m) => ENTITIES[m] ?? m)
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, '')
    .replace(/[*_`~]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function gerarResumo(conteudo, limite = 160) {
  const texto = textoPuro(conteudo)
  if (texto.length <= limite) return texto
  const corte = texto.slice(0, limite + 1)
  const espaco = corte.lastIndexOf(' ')
  const base = espaco > limite * 0.6 ? corte.slice(0, espaco) : texto.slice(0, limite)
  return `${base.replace(/[\s.,;:!?\-–—]+$/, '')}…`
}