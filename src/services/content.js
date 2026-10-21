/**
 * Fonte de conteúdo do site: a API pública do Directus (`VITE_DIRECTUS_URL`).
 *
 * Sem URL configurada, `cmsEnabled` é `false` e o site usa só src/data/site.js.
 * Com a URL, o que vier do Directus (itens publicados e singletons preenchidos)
 * substitui o conteúdo estático; o que falhar ou estiver vazio mantém o estático.
 * `cmsMappers.js` converte os itens para o formato das seções.
 */
import * as directus from './directus'

export const cmsEnabled = directus.isDirectusEnabled

/**
 * URL de um arquivo do Directus. `preset` é a chave de um preset de imagem
 * (blog-capa, projeto, logo-cliente, avatar, compartilhamento); sem preset, o original.
 */
export function imageUrl(ref, preset) {
  return directus.assetUrl(ref, preset ? { key: preset } : {})
}

export const fetchPosts = () => directus.getPosts()
export const fetchPostBySlug = (slug) => directus.getPostBySlug(slug)
export const fetchProjetos = () => directus.getProjetos()
export const fetchProjetoBySlug = (slug) => directus.getProjetoBySlug(slug)
export const fetchClientes = () => directus.getClientes()
export const fetchDepoimentos = () => directus.getDepoimentos()
export const fetchSingleton = (collection) => directus.getSingleton(collection)
