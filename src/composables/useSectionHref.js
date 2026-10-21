import { useRoute } from 'vue-router'

/**
 * Âncoras da landing page (`#sobre`, `#contato`...) só existem na Home.
 * Fora dela (ex.: /blog), o link aponta para `/#secao`.
 */
export function useSectionHref() {
  const route = useRoute()
  return (href) => {
    if (typeof href !== 'string' || !href.startsWith('#')) return href
    return route.path === '/' ? href : `/${href}`
  }
}
