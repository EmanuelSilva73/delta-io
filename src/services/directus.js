/**
 * Camada de acesso à API pública do Directus (somente leitura, sem token).
 *
 * A URL base vem de `VITE_DIRECTUS_URL`. Se estiver vazia, `isDirectusEnabled`
 * é `false` e as seções do site continuam usando o conteúdo de `src/data/site.js`.
 * O acesso público do Directus só retorna itens com `status = published` (e os
 * singletons); o filtro também é enviado aqui para o caso de a API ser usada com
 * outra política.
 */

export const DIRECTUS_URL = (import.meta.env.VITE_DIRECTUS_URL || '').trim().replace(/\/+$/, '')
const REQUEST_TIMEOUT_MS = 5000

export const isDirectusEnabled = DIRECTUS_URL !== ''

const published = { status: { _eq: 'published' } }

export function buildQuery(params = {}) {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue
    if (Array.isArray(value)) {
      query.set(key, value.join(','))
    } else if (typeof value === 'object') {
      query.set(key, JSON.stringify(value))
    } else {
      query.set(key, String(value))
    }
  }
  const text = query.toString()
  return text ? `?${text}` : ''
}

async function request(path, params) {
  if (!isDirectusEnabled) {
    throw new Error('Directus desativado (VITE_DIRECTUS_URL vazio)')
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(`${DIRECTUS_URL}${path}${buildQuery(params)}`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
    if (!response.ok) {
      throw new Error(`Directus ${path}: HTTP ${response.status}`)
    }
    const json = await response.json()
    return json?.data ?? null
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Monta a URL de um arquivo do Directus (`/assets/<id>`). O Directus só aceita os
 * presets cadastrados (`{ key: 'blog-capa' }`, ver setup-schema.mjs); sem `params`,
 * devolve o arquivo original.
 */
export function assetUrl(fileId, params = {}) {
  if (!isDirectusEnabled || !fileId) return null
  const id = typeof fileId === 'object' ? fileId.id : fileId
  if (!id) return null
  return `${DIRECTUS_URL}/assets/${encodeURIComponent(id)}${buildQuery(params)}`
}

/** Converte URLs relativas do Directus (ex.: `/assets/<id>` no HTML do editor) em absolutas. */
export function resolveDirectusUrl(url) {
  if (!isDirectusEnabled || !url || !url.startsWith('/assets/')) return url
  return `${DIRECTUS_URL}${url}`
}

const postListFields = [
  'id',
  'titulo',
  'slug',
  'data_publicacao',
  'imagem_capa',
  'categoria',
  'tags',
  'conteudo',
  'date_created',
]

export function getPosts({ limit = -1 } = {}) {
  return request('/items/posts', {
    fields: postListFields,
    filter: published,
    sort: ['-data_publicacao', '-date_created'],
    limit,
  })
}

export async function getPostBySlug(slug) {
  const items = await request('/items/posts', {
    fields: ['*'],
    filter: { _and: [published, { slug: { _eq: slug } }] },
    limit: 1,
  })
  return items?.[0] ?? null
}

const projetoFields = ['*', 'cliente.id', 'cliente.nome', 'cliente.logo']

export function getProjetos({ limit = -1 } = {}) {
  return request('/items/projetos', {
    fields: projetoFields,
    filter: published,
    sort: ['ordem', '-date_created'],
    limit,
  })
}

export async function getProjetoBySlug(slug) {
  const items = await request('/items/projetos', {
    fields: projetoFields,
    filter: { _and: [published, { slug: { _eq: slug } }] },
    limit: 1,
  })
  return items?.[0] ?? null
}

export function getClientes({ limit = -1 } = {}) {
  return request('/items/clientes', {
    fields: ['id', 'nome', 'segmento', 'logo', 'site', 'ordem'],
    filter: published,
    sort: ['ordem', 'nome'],
    limit,
  })
}

export function getDepoimentos({ limit = -1 } = {}) {
  return request('/items/depoimentos', {
    fields: ['*', 'cliente.nome', 'cliente.segmento'],
    filter: published,
    sort: ['ordem', '-date_created'],
    limit,
  })
}

/** Lê um singleton (ex.: `delta_io`); sem item salvo, o Directus devolve os padrões. */
export function getSingleton(collection) {
  return request(`/items/${collection}`, { fields: ['*'] })
}
