import { createApp } from 'vue'
import { createWebHistory } from 'vue-router'
import App from './App.vue'
import { createAppRouter } from './router'
import { loadSiteContent } from './composables/useSiteContent'

import vuetify from './plugins/vuetify'
import './styles/main.css'
import './styles/card-grid.css'

const app = createApp(App)
const router = createAppRouter(createWebHistory(import.meta.env.BASE_URL))

app.use(router)
app.use(vuetify)

// Espera o contato do Directus para não trocar o conteúdo depois de exibido. Se o
// Directus demorar mais que isso, o site abre com o conteúdo padrão e atualiza ao chegar.
// O painel (/deltaio) não usa esses dados e abre sem esperar.
const CONTENT_WAIT_MS = 2000
const isAdminPath = window.location.pathname.startsWith('/deltaio')
const contentReady = isAdminPath
  ? Promise.resolve()
  : Promise.race([
      loadSiteContent().catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, CONTENT_WAIT_MS)),
    ])

Promise.all([router.isReady(), contentReady]).then(() => app.mount('#app'))
