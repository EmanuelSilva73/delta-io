/**
 * Estado do login do painel. Na primeira visita a uma tela protegida, tenta renovar a
 * sessão (o cookie httpOnly do Directus, se ainda válido) e lê o usuário em /users/me.
 */
import { reactive } from 'vue'
import { getMe, login, logout, refreshSession, setSessionLostHandler } from './api'

export const session = reactive({ user: null, checked: false, expired: false })

let checking = null

export function ensureSession() {
  if (session.checked) return Promise.resolve(session.user)
  if (!checking) {
    checking = refreshSession()
      .then(() => getMe())
      .then((user) => (session.user = user))
      .catch(() => (session.user = null))
      .finally(() => {
        session.checked = true
        checking = null
      })
  }
  return checking.then(() => session.user)
}

export async function signIn(email, password, otp) {
  await login(email, password, otp)
  session.user = await getMe()
  session.checked = true
  session.expired = false
  return session.user
}

export async function signOut() {
  await logout()
  session.user = null
  session.checked = true
}

/** Registra o que fazer quando a sessão expira (o router manda para o login). */
export function onSessionExpired(handler) {
  setSessionLostHandler(() => {
    if (!session.user) return
    session.user = null
    session.expired = true
    handler()
  })
}
