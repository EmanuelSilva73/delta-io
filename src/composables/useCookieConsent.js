import { readonly, ref } from 'vue'

/**
 * Consentimento de cookies (LGPD).
 *
 * A escolha fica no localStorage (COOKIE_CONSENT_KEY) e vale por COOKIE_CONSENT_MAX_AGE_DAYS.
 * Categorias: `necessary` (sempre ativa) e `analytics` (Google Analytics).
 *
 * O Google Analytics só é carregado com `analytics: true`. O script do GA (vite.config.js)
 * lê esta mesma chave ao abrir a página e expõe `window.deltaLoadAnalytics()`, chamado aqui
 * quando a pessoa aceita depois. Se mudar a chave ou o formato, ajuste também o vite.config.js.
 */
export const COOKIE_CONSENT_KEY = 'delta-cookie-consent'
export const COOKIE_CONSENT_VERSION = 1
export const COOKIE_CONSENT_MAX_AGE_DAYS = 365

const GA_ID = import.meta.env.VITE_GA_ID
const DAY_MS = 24 * 60 * 60 * 1000

function readStored() {
  try {
    const value = JSON.parse(localStorage.getItem(COOKIE_CONSENT_KEY))
    if (!value || value.version !== COOKIE_CONSENT_VERSION) return null
    const age = Date.now() - new Date(value.date).getTime()
    if (!(age >= 0 && age < COOKIE_CONSENT_MAX_AGE_DAYS * DAY_MS)) return null
    return { analytics: value.analytics === true }
  } catch {
    return null
  }
}

const consent = ref(typeof window === 'undefined' ? null : readStored())
// Banner aberto: sem escolha válida, ou quando a pessoa pede para rever as preferências.
const bannerOpen = ref(consent.value === null)
const customizing = ref(false)

/** Apaga os cookies do Google Analytics (_ga, _ga_<ID>) em todos os domínios possíveis. */
function clearAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map((part) => part.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_') || name === '_gid')
  const host = location.hostname
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`]
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`
    }
  }
}

function applyAnalytics(enabled) {
  if (GA_ID) window[`ga-disable-${GA_ID}`] = !enabled
  if (enabled) window.deltaLoadAnalytics?.()
  else clearAnalyticsCookies()
}

function save(analytics) {
  const value = {
    version: COOKIE_CONSENT_VERSION,
    necessary: true,
    analytics,
    date: new Date().toISOString(),
  }
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(value))
  } catch {
    // Navegação privada ou armazenamento bloqueado: a escolha vale só nesta visita.
  }
  consent.value = { analytics }
  bannerOpen.value = false
  customizing.value = false
  applyAnalytics(analytics)
}

/** A pessoa autorizou cookies de estatística (usado também por src/analytics.js). */
export function hasAnalyticsConsent() {
  return consent.value?.analytics === true
}

export function useCookieConsent() {
  return {
    consent: readonly(consent),
    bannerOpen: readonly(bannerOpen),
    customizing,
    acceptAll: () => save(true),
    rejectOptional: () => save(false),
    savePreferences: (analytics) => save(Boolean(analytics)),
    openPreferences: () => {
      customizing.value = true
      bannerOpen.value = true
    },
    close: () => {
      // Fechar sem escolher só é possível quando já existe uma escolha salva.
      if (consent.value) {
        bannerOpen.value = false
        customizing.value = false
      }
    },
  }
}
