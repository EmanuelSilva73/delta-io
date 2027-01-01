/**
 * Pré-renderização (build): gera o HTML de cada página pública para buscadores e prévias
 * de link. Usado só por scripts/prerender.mjs; no navegador o site continua sendo
 * montado por src/main.js.
 */
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'
import App from './App.vue'
import vuetify from './plugins/vuetify'
import { createAppRouter } from './router'
import { artigos } from './site/blog'
import { siteRoutes } from './site/routes'

export { artigos }
export const paths = [...siteRoutes.map((r) => r.path), ...artigos.map((a) => `/blog/${a.slug}`)]

export async function render(url) {
  const app = createSSRApp(App)
  const router = createAppRouter(createMemoryHistory())
  app.use(router)
  app.use(vuetify)
  await router.push(url)
  await router.isReady()
  const html = await renderToString(app, {})
  const route = router.currentRoute.value
  return { html, meta: route.meta, path: route.path }
}
