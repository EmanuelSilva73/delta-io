import { onMounted, ref, shallowRef } from 'vue'
import {
  cmsEnabled,
  fetchClientes,
  fetchDepoimentos,
  fetchPosts,
  fetchProjetos,
} from '../services/content'
import { mapPosts, mapProjetos } from '../services/cmsMappers'
import { staticPosts } from '../services/staticPosts'
import { staticProjects } from '../services/staticProjects'

// Cache por sessão: Home e /blog reaproveitam a mesma requisição.
const cache = new Map()

function cached(key, loader) {
  if (!cache.has(key)) {
    const promise = loader().catch((error) => {
      cache.delete(key)
      throw error
    })
    cache.set(key, promise)
  }
  return cache.get(key)
}

export const loadPosts = () => cached('posts', fetchPosts)
export const loadProjetos = () => cached('projetos', fetchProjetos)
export const loadClientes = () => cached('clientes', fetchClientes)
export const loadDepoimentos = () => cached('depoimentos', fetchDepoimentos)

/**
 * Carrega uma coleção do Directus (ver services/content.js) com
 * fallback para o conteúdo estático de `site.js`.
 *
 * - Sem CMS configurado: devolve o fallback de forma síncrona (nenhuma requisição).
 * - Com CMS: enquanto carrega, `loading` fica `true` (as seções mantêm o conteúdo
 *   estático invisível, reservando o espaço para evitar saltos de layout).
 *   Se a requisição falhar, vier vazia ou `map` devolver `null`, o fallback continua valendo.
 *
 * @param {object} options
 * @param {string} options.label nome usado nos avisos do console
 * @param {() => Promise<any[]>} options.load função que busca os itens (ex.: `loadPosts`)
 * @param {(items: any[]) => any} options.map converte os itens no formato usado pela seção
 * @param {any} options.fallback conteúdo estático
 */
export function useCmsCollection({ label, load, map, fallback }) {
  const data = shallowRef(fallback)
  const fromCms = ref(false)
  const loading = ref(cmsEnabled)

  onMounted(async () => {
    if (!cmsEnabled) return
    try {
      const items = await load()
      if (Array.isArray(items) && items.length > 0) {
        const mapped = map(items)
        if (mapped !== null && mapped !== undefined) {
          data.value = mapped
          fromCms.value = true
        }
      }
    } catch (error) {
      console.warn(`[cms] usando conteúdo estático para "${label}":`, error)
    } finally {
      loading.value = false
    }
  })

  return { data, fromCms, loading }
}

/** Artigos do blog: do CMS quando houver publicados, senão os de `site.js`. */
export const usePosts = () =>
  useCmsCollection({ label: 'posts', load: loadPosts, map: mapPosts, fallback: staticPosts })

/** Projetos: do CMS quando houver publicados, senão os de `site.js`. */
export const useProjetos = () =>
  useCmsCollection({
    label: 'projetos',
    load: loadProjetos,
    map: mapProjetos,
    fallback: staticProjects,
  })
