/**
 * Google Analytics 4 (gtag.js).
 *
 * - Só carrega depois do consentimento de cookies (src/site/consent.js).
 * - Só no domínio real (deltaio.com.br / www) e no build de produção: em dev, localhost e
 *   preview não carrega.
 * - Painel /deltaio fora do GA: ao entrar numa rota do painel, desliga o envio
 *   (window['ga-disable-<ID>']) antes da troca de URL; ao voltar para o site, religa.
 *   As trocas de rota do site (SPA) são contadas pela medição otimizada do GA4 (histórico);
 *   por isso não há page_view manual.
 */
const GA_ID = import.meta.env.VITE_GA_ID
const ADMIN = /^\/deltaio(\/|$)/
let carregado = false

export function setAnalyticsForPath(path) {
  if (!GA_ID || typeof window === 'undefined') return
  window[`ga-disable-${GA_ID}`] = ADMIN.test(path)
}

export function loadAnalytics() {
  if (carregado || !GA_ID || !import.meta.env.PROD || typeof window === 'undefined') return
  if (!/^(www\.)?deltaio\.com\.br$/.test(location.hostname)) return
  carregado = true
  setAnalyticsForPath(location.pathname)
  const tag = document.createElement('script')
  tag.async = true
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(tag)
  window.dataLayer = window.dataLayer || []
  window.gtag = function () {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
}
