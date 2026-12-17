import { ref } from 'vue'
import { loadAnalytics } from '../analytics'

/**
 * Consentimento de cookies (LGPD). O Google Analytics só carrega depois do "Entendi"
 * (ou numa visita seguinte, se a pessoa já tinha aceitado). Ver src/analytics.js.
 */
const KEY = 'dl-cookies'

export const cookiesOpen = ref(false)

function aceitou() {
  try {
    return localStorage.getItem(KEY) === 'ok'
  } catch {
    return false
  }
}

/** Chamado uma vez no navegador: carrega o GA se já houver consentimento ou abre o aviso. */
export function initConsent() {
  if (typeof window === 'undefined') return
  if (aceitou()) loadAnalytics()
  else cookiesOpen.value = true
}

export function acceptCookies() {
  try {
    localStorage.setItem(KEY, 'ok')
  } catch {
    // sem armazenamento: o aviso volta na próxima visita
  }
  cookiesOpen.value = false
  loadAnalytics()
}

export function openCookies() {
  cookiesOpen.value = true
}
