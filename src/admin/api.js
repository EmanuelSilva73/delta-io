/**
 * Cliente REST do Directus para o painel /deltaio (com login).
 *
 * Login em modo "session" (directus.io/docs/api/authentication e
 * directus.io/docs/guides/auth/tokens-cookies): o Directus grava o cookie httpOnly
 * `directus_session_token` no próprio domínio e o painel só envia `credentials: 'include'`.
 * O token não fica acessível ao JavaScript nem no localStorage. Ele expira (ACCESS_TOKEN_TTL,
 * padrão 15 min) e é renovado com POST /auth/refresh antes disso; se uma requisição
 * voltar 401, o painel tenta renovar uma vez e repete. Logout: POST /auth/logout.
 */
import { DIRECTUS_URL, buildQuery, isDirectusEnabled } from '../services/directus'

export { DIRECTUS_URL, isDirectusEnabled }

const REQUEST_TIMEOUT_MS = 20000
const UPLOAD_TIMEOUT_MS = 120000
const REFRESH_MARGIN_MS = 60000

const MESSAGES = {
  INVALID_CREDENTIALS: 'E-mail ou senha incorretos.',
  INVALID_OTP: 'Código de verificação inválido.',
  USER_SUSPENDED: 'Este usuário está suspenso.',
  TOKEN_EXPIRED: 'Sua sessão expirou. Entre novamente.',
  INVALID_TOKEN: 'Sua sessão expirou. Entre novamente.',
  FORBIDDEN: 'Você não tem permissão para fazer isso (ou o item não existe mais).',
  ROUTE_NOT_FOUND: 'Endereço não encontrado no servidor.',
  RECORD_NOT_UNIQUE: 'Já existe um item com esse valor.',
  FAILED_VALIDATION: 'Algum campo não passou na validação do servidor.',
  INVALID_PAYLOAD: 'Os dados enviados não são válidos.',
  CONTENT_TOO_LARGE: 'O arquivo é maior que o limite aceito pelo servidor.',
  UNSUPPORTED_MEDIA_TYPE: 'Tipo de arquivo não aceito pelo servidor.',
  REQUESTS_EXCEEDED: 'Muitas requisições seguidas. Aguarde alguns segundos e tente de novo.',
  SERVICE_UNAVAILABLE: 'O servidor está ocupado ou reiniciando. Tente de novo em instantes.',
}

export class ApiError extends Error {
  constructor(message, { status = 0, code = '', field = '' } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.field = field
  }
}

/** Mensagem amigável para qualquer erro (ApiError, rede, tempo esgotado). */
export function errorMessage(error) {
  if (error instanceof ApiError) return error.message
  return 'Algo deu errado. Tente de novo.'
}

function networkError(error) {
  if (error?.name === 'AbortError') {
    return new ApiError('O servidor demorou demais para responder. Tente de novo.', {
      code: 'TIMEOUT',
    })
  }
  return new ApiError(
    `Não foi possível conectar ao servidor do painel (${DIRECTUS_URL || 'endereço não configurado'}). ` +
      'Verifique se ele está rodando.',
    { code: 'NETWORK' },
  )
}

function toApiError(status, json) {
  const first = json?.errors?.[0]
  const code = first?.extensions?.code || ''
  const field = first?.extensions?.field || ''
  let message = MESSAGES[code]
  if (!message && status === 413) message = MESSAGES.CONTENT_TOO_LARGE
  if (!message) message = first?.message || `Erro ${status} do servidor.`
  // Mensagens cruas do servidor não devem citar o nome do sistema por trás do painel.
  if (/directus/i.test(message)) message = `Erro ${status} do servidor.`
  return new ApiError(message, { status, code, field })
}

// ---------------------------------------------------------------------------
// Sessão (renovação automática)
// ---------------------------------------------------------------------------
let refreshTimer = null
let refreshing = null
let onSessionLost = () => {}

/** Chamado quando a sessão não pode mais ser renovada (o painel volta para o login). */
export function setSessionLostHandler(handler) {
  onSessionLost = handler
}

function scheduleRefresh(expiresMs) {
  clearTimeout(refreshTimer)
  if (!expiresMs) return
  const wait = Math.max(expiresMs - REFRESH_MARGIN_MS, 10000)
  refreshTimer = setTimeout(() => {
    refreshSession().catch(() => onSessionLost())
  }, wait)
}

async function send(method, path, { params, body, form, timeout = REQUEST_TIMEOUT_MS } = {}) {
  if (!isDirectusEnabled) {
    throw new ApiError(
      'O painel não está configurado neste ambiente (falta o endereço do servidor no .env do site).',
      {
        code: 'DISABLED',
      },
    )
  }
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)
  const headers = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  const init = { method, headers, credentials: 'include', signal: controller.signal }
  if (form) init.body = form
  else if (body !== undefined) init.body = JSON.stringify(body)

  let response
  try {
    response = await fetch(`${DIRECTUS_URL}${path}${buildQuery(params)}`, init)
  } catch (error) {
    throw networkError(error)
  } finally {
    clearTimeout(timer)
  }

  const text = response.status === 204 ? '' : await response.text()
  let json
  try {
    json = text ? JSON.parse(text) : null
  } catch {
    json = null
  }
  if (!response.ok) throw toApiError(response.status, json)
  return json?.data ?? null
}

/** Requisição autenticada; em 401, renova a sessão uma vez e repete. */
export async function request(method, path, options = {}) {
  try {
    return await send(method, path, options)
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401 || path.startsWith('/auth/')) {
      throw error
    }
    try {
      await refreshSession()
    } catch {
      onSessionLost()
      throw new ApiError(MESSAGES.TOKEN_EXPIRED, { status: 401, code: 'TOKEN_EXPIRED' })
    }
    return send(method, path, options)
  }
}

export async function login(email, password, otp) {
  const data = await send('POST', '/auth/login', {
    body: { email, password, mode: 'session', ...(otp ? { otp } : {}) },
  })
  scheduleRefresh(data?.expires)
  return data
}

/** Renova o cookie de sessão (uma chamada por vez, mesmo com várias telas pedindo). */
export function refreshSession() {
  if (!refreshing) {
    refreshing = send('POST', '/auth/refresh', { body: { mode: 'session' } })
      .then((data) => {
        scheduleRefresh(data?.expires)
        return data
      })
      .finally(() => {
        refreshing = null
      })
  }
  return refreshing
}

export async function logout() {
  clearTimeout(refreshTimer)
  try {
    await send('POST', '/auth/logout', { body: { mode: 'session' } })
  } catch {
    // Sessão já inválida: nada a fazer.
  }
}

export const getMe = () =>
  request('GET', '/users/me', { params: { fields: ['id', 'first_name', 'last_name', 'email'] } })

// ---------------------------------------------------------------------------
// Senha esquecida (directus.io/docs/api/authentication: "Request a Password Reset" e
// "Reset a Password"). O Directus responde igual para e-mails cadastrados ou não, então a
// tela não revela quem tem conta. O link do e-mail aponta para reset_url?token=...; esse
// endereço precisa estar em PASSWORD_RESET_URL_ALLOW_LIST no .env do Directus.
// ---------------------------------------------------------------------------
export const resetPasswordUrl = () => `${window.location.origin}/deltaio/redefinir-senha`

export async function requestPasswordReset(email) {
  await send('POST', '/auth/password/request', { body: { email, reset_url: resetPasswordUrl() } })
}

/** Token de uso único (vale 1 dia; deixa de valer quando a senha muda). */
export async function resetPassword(token, password) {
  await send('POST', '/auth/password/reset', { body: { token, password } })
}

// ---------------------------------------------------------------------------
// Itens (directus.io/docs/api/items)
// ---------------------------------------------------------------------------
export const listItems = (collection, params) => request('GET', `/items/${collection}`, { params })
export const getItem = (collection, id) =>
  request('GET', `/items/${collection}/${encodeURIComponent(id)}`, { params: { fields: ['*'] } })
export const getSingleton = (collection) =>
  request('GET', `/items/${collection}`, { params: { fields: ['*'] } })
export const createItem = (collection, data) =>
  request('POST', `/items/${collection}`, { body: data })
export const updateItem = (collection, id, data) =>
  request('PATCH', `/items/${collection}/${encodeURIComponent(id)}`, { body: data })
export const updateSingleton = (collection, data) =>
  request('PATCH', `/items/${collection}`, { body: data })
/** Atualiza vários itens de uma vez (lista de `{ id, ...campos }`), ex.: a ordem. */
export const updateItemsBatch = (collection, items) =>
  request('PATCH', `/items/${collection}`, { body: items })
export const deleteItem = (collection, id) =>
  request('DELETE', `/items/${collection}/${encodeURIComponent(id)}`)

/** Quantidade de itens por status: `{ draft: 2, published: 5, archived: 0, total: 7 }`. */
export async function countByStatus(collection) {
  const rows = await listItems(collection, { aggregate: { count: '*' }, groupBy: ['status'] })
  const counts = { draft: 0, published: 0, archived: 0, total: 0 }
  for (const row of rows ?? []) {
    const n = Number(row.count) || 0
    if (row.status in counts) counts[row.status] += n
    counts.total += n
  }
  return counts
}

/** Maior valor de `ordem` da coleção (novos itens entram no fim da lista). */
export async function maxOrdem(collection) {
  const rows = await listItems(collection, { aggregate: { max: 'ordem' } })
  return Number(rows?.[0]?.max?.ordem) || 0
}

/** `true` se outro item da coleção já usa este slug. */
export async function slugTaken(collection, slug, exceptId) {
  const filter = { slug: { _eq: slug } }
  const items = await listItems(collection, {
    fields: ['id'],
    filter: exceptId ? { _and: [filter, { id: { _neq: exceptId } }] } : filter,
    limit: 1,
  })
  return Array.isArray(items) && items.length > 0
}

// ---------------------------------------------------------------------------
// Arquivos (directus.io/docs/api/files e /docs/guides/files/upload)
// ---------------------------------------------------------------------------
let foldersPromise = null

/** Ids das pastas "Site/<nome>" criadas pelo setup-schema.mjs do delta-io-cms. */
export function getSiteFolders() {
  if (!foldersPromise) {
    foldersPromise = request('GET', '/folders', {
      params: { fields: ['id', 'name', 'parent'], limit: -1 },
    })
      .then((folders) => {
        const site = folders?.find((f) => f.name === 'Site' && !f.parent)
        const map = {}
        for (const f of folders ?? []) if (site && f.parent === site.id) map[f.name] = f.id
        return map
      })
      .catch((error) => {
        foldersPromise = null
        throw error
      })
  }
  return foldersPromise
}

/** Envia um arquivo para a pasta Site/<folderName>. Os campos vão antes do arquivo. */
export async function uploadFile(file, folderName) {
  const folders = await getSiteFolders()
  const folder = folders[folderName]
  if (!folder) {
    throw new ApiError(
      `A pasta "Site/${folderName}" não existe no servidor. Rode o setup-schema.mjs do CMS.`,
      { code: 'NO_FOLDER' },
    )
  }
  const form = new FormData()
  form.append('folder', folder)
  form.append('title', file.name.replace(/\.[^.]+$/, ''))
  form.append('file', file)
  return request('POST', '/files', { form, timeout: UPLOAD_TIMEOUT_MS })
}

export const getFileInfo = (id) =>
  request('GET', `/files/${encodeURIComponent(id)}`, {
    params: { fields: ['id', 'filename_download', 'type', 'filesize', 'width', 'height'] },
  })

/** URL de um arquivo; `key` é um preset de imagem (blog-capa, projeto, avatar...). */
export function fileUrl(id, key) {
  if (!id) return ''
  return `${DIRECTUS_URL}/assets/${encodeURIComponent(id)}${key ? `?key=${key}` : ''}`
}
