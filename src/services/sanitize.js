import DOMPurify from 'dompurify'
import { resolveDirectusUrl } from './directus'

// Imagens/links relativos do editor do Directus (`/assets/<id>`) passam a apontar
// para o Directus; links externos abrem em nova aba.
DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (node.tagName === 'IMG' && node.getAttribute('src')) {
    node.setAttribute('src', resolveDirectusUrl(node.getAttribute('src')))
    node.setAttribute('loading', 'lazy')
  }
  if (node.tagName === 'A' && node.getAttribute('href')) {
    const href = resolveDirectusUrl(node.getAttribute('href'))
    node.setAttribute('href', href)
    if (/^https?:\/\//i.test(href)) {
      node.setAttribute('target', '_blank')
      node.setAttribute('rel', 'noopener noreferrer')
    }
  }
})

/** Sanitiza o HTML vindo do editor do Directus antes de renderizar com v-html. */
export function sanitizeHtml(html) {
  return DOMPurify.sanitize(html || '', {
    USE_PROFILES: { html: true },
    ADD_ATTR: ['target'],
    FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select'],
  })
}
