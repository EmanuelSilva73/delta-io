import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

/**
 * Google Analytics 4 (gtag.js) com consentimento (LGPD): o script entra logo após <head> só
 * no build de produção e quando VITE_GA_ID está definido (.env.production). No navegador, só
 * vale no domínio real (deltaio.com.br / www) e fora do painel /deltaio.
 *
 * O gtag.js NÃO é baixado ao abrir a página: só se a pessoa aceitou cookies de estatística
 * (chave `delta-cookie-consent` no localStorage, ver src/composables/useCookieConsent.js) ou
 * quando ela aceita no banner, que chama `window.deltaLoadAnalytics()`.
 * As trocas de rota do site (SPA) são contadas pela medição otimizada do GA4 (histórico);
 * por isso não há page_view manual (evita contar duas vezes). Ver src/analytics.js.
 */
function googleAnalytics(mode, id) {
  return {
    name: 'delta-google-analytics',
    transformIndexHtml(html) {
      if (mode !== 'production' || !id) return html
      const tag = `
    <!-- Google tag (gtag.js), carregada só com consentimento -->
    <script>
      (function () {
        if (!/^(www\\.)?deltaio\\.com\\.br$/.test(location.hostname)) return;
        var loaded = false;
        window.deltaLoadAnalytics = function () {
          if (loaded || /^\\/deltaio(\\/|$)/.test(location.pathname)) return;
          loaded = true;
          var s = document.createElement('script');
          s.async = true;
          s.src = 'https://www.googletagmanager.com/gtag/js?id=${id}';
          document.head.appendChild(s);
          window.dataLayer = window.dataLayer || [];
          window.gtag = function () { dataLayer.push(arguments); };
          gtag('js', new Date());
          gtag('config', '${id}', { anonymize_ip: true });
        };
        try {
          var c = JSON.parse(localStorage.getItem('delta-cookie-consent'));
          var fresh = c && c.version === 1 && Date.now() - new Date(c.date).getTime() < 365 * 864e5;
          if (fresh && c.analytics === true) window.deltaLoadAnalytics();
        } catch (e) {}
      })();
    </script>`
      return html.replace(/<head>/i, (m) => m + tag)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    googleAnalytics(mode, loadEnv(mode, process.cwd(), 'VITE_').VITE_GA_ID),
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
