/**
 * Painel /deltaio fora do Google Analytics: ao entrar numa rota do painel, desliga o envio
 * (window['ga-disable-<ID>']) antes da troca de URL; ao voltar para o site, religa.
 * Assim a medição otimizada do GA4 (page_view nas mudanças de histórico) não conta o painel.
 * Se a página já abriu no painel, o gtag nem é carregado (index.html).
 */
const GA_ID = import.meta.env.VITE_GA_ID

export function setAnalyticsForPath(path) {
  if (!GA_ID || typeof window === 'undefined') return
  window[`ga-disable-${GA_ID}`] = /^\/deltaio(\/|$)/.test(path)
}
