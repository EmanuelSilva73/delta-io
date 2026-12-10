import { hasAnalyticsConsent } from './composables/useCookieConsent'

/**
 * Google Analytics só com consentimento (LGPD) e nunca no painel /deltaio.
 * Ao entrar numa rota do painel, desliga o envio (window['ga-disable-<ID>']) antes da troca de
 * URL; ao voltar para o site, religa (se houver consentimento) e carrega o gtag, caso a página
 * tenha sido aberta no painel. Assim a medição otimizada do GA4 (page_view nas mudanças de
 * histórico) não conta o painel. O carregamento do gtag está em vite.config.js.
 */
const GA_ID = import.meta.env.VITE_GA_ID

export function setAnalyticsForPath(path) {
  if (!GA_ID || typeof window === 'undefined') return
  const admin = /^\/deltaio(\/|$)/.test(path)
  const enabled = !admin && hasAnalyticsConsent()
  window[`ga-disable-${GA_ID}`] = !enabled
  if (enabled) window.deltaLoadAnalytics?.()
}
