import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

/**
 * Google Analytics 4 (gtag.js): entra logo após <head> só no build de produção e quando
 * VITE_GA_ID está definido (.env.production). No navegador, só carrega no domínio real
 * (deltaio.com.br / www) e fora do painel /deltaio. Em dev, localhost e preview não carrega.
 * As trocas de rota do site (SPA) são contadas pela medição otimizada do GA4 (histórico);
 * por isso não há page_view manual (evita contar duas vezes). Ver src/analytics.js.
 */
function googleAnalytics(mode, id) {
  return {
    name: 'delta-google-analytics',
    transformIndexHtml(html) {
      if (mode !== 'production' || !id) return html
      const tag = `
    <!-- Google tag (gtag.js) -->
    <script>
      (function () {
        var host = location.hostname, path = location.pathname;
        if (!/^(www\\.)?deltaio\\.com\\.br$/.test(host) || /^\\/deltaio(\\/|$)/.test(path)) return;
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=${id}';
        document.head.appendChild(s);
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { dataLayer.push(arguments); };
        gtag('js', new Date());
        gtag('config', '${id}');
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
