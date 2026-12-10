import { createRouter, createWebHistory } from 'vue-router'
import { setAnalyticsForPath } from '../analytics'
import HomeView from '../views/HomeView.vue'
import { stashResetToken } from '../admin/resetToken'
import { findSolution } from '../data/site'

// A Home é a landing page (uma seção por componente) e usa âncoras
// (#inicio, #sobre, #solucoes, #contato) para a navegação interna.
// Soluções: /solucoes/<slug>. Páginas legais (LGPD): /politica-de-privacidade, /lgpd e
// /politica-de-cookies.
// O conteúdo vem do Directus (ver src/services/content.js) ou, sem ele, de src/data/site.js.
// /deltaio é o painel de edição (src/admin): login do Directus, fora dos buscadores.
const ADMIN_LISTS = ':section(blog|clientes|depoimentos|projetos)'
const FormView = () => import('../admin/views/FormView.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      // Detalhamento de cada solução (conteúdo em site.js); slug desconhecido volta para a Home.
      path: '/solucoes/:slug',
      name: 'solucao',
      component: () => import('../views/SolutionView.vue'),
      props: true,
      beforeEnter: (to) => (findSolution(to.params.slug) ? true : { path: '/', hash: '#solucoes' }),
    },
    {
      path: '/:page(politica-de-privacidade|lgpd|politica-de-cookies)',
      name: 'legal',
      component: () => import('../views/LegalView.vue'),
      props: true,
    },
    {
      path: '/blog',
      name: 'blog',
      component: () => import('../views/BlogView.vue'),
    },
    {
      path: '/blog/:slug',
      name: 'blog-post',
      component: () => import('../views/BlogPostView.vue'),
    },
    {
      path: '/projetos',
      name: 'projetos',
      component: () => import('../views/ProjetosView.vue'),
    },
    {
      path: '/projetos/:slug',
      name: 'projeto',
      component: () => import('../views/ProjetoView.vue'),
    },
    {
      path: '/deltaio/entrar',
      name: 'admin-login',
      component: () => import('../admin/views/LoginView.vue'),
      meta: { admin: true, guest: true },
    },
    {
      path: '/deltaio/esqueci-senha',
      name: 'admin-forgot',
      component: () => import('../admin/views/ForgotPasswordView.vue'),
      meta: { admin: true, guest: true },
    },
    {
      // Aberta pelo link do e-mail (?token=...); funciona com ou sem login.
      path: '/deltaio/redefinir-senha',
      name: 'admin-reset',
      component: () => import('../admin/views/ResetPasswordView.vue'),
      meta: { admin: true },
    },
    {
      path: '/deltaio',
      component: () => import('../admin/AdminLayout.vue'),
      meta: { admin: true, requiresAuth: true },
      children: [
        {
          path: '',
          name: 'admin-dashboard',
          component: () => import('../admin/views/DashboardView.vue'),
        },
        { path: 'sobre', name: 'admin-sobre', component: FormView, props: { section: 'sobre' } },
        {
          path: ADMIN_LISTS,
          name: 'admin-list',
          component: () => import('../admin/views/ListView.vue'),
          props: true,
        },
        { path: `${ADMIN_LISTS}/novo`, name: 'admin-new', component: FormView, props: true },
        { path: `${ADMIN_LISTS}/:id(\\d+)`, name: 'admin-edit', component: FormView, props: true },
      ],
    },
    {
      path: '/deltaio/:pathMatch(.*)*',
      redirect: '/deltaio',
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    // Mudança só de filtro (?categoria=...) mantém a posição da página.
    if (to.path === from.path && to.hash === from.hash) {
      return false
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    if (savedPosition) {
      return savedPosition
    }
    // Nova página sempre abre no topo (sem a rolagem suave global).
    return { top: 0, behavior: 'instant' }
  },
})

// Painel: exige login do Directus (o módulo do painel só carrega nas rotas /deltaio).
let sessionLostHooked = false
router.beforeEach(async (to) => {
  if (!to.meta.admin) return true
  setAdminMeta(true)
  // O token do link "redefinir senha" sai da URL antes de qualquer outra coisa (vai para a
  // memória). Sem ele na barra de endereço, não fica no histórico nem vai em Referer.
  if (to.name === 'admin-reset' && to.query.token !== undefined) {
    if (typeof to.query.token === 'string') stashResetToken(to.query.token)
    return { name: 'admin-reset', replace: true }
  }
  const { ensureSession, onSessionExpired } = await import('../admin/session')
  if (!sessionLostHooked) {
    sessionLostHooked = true
    onSessionExpired(() =>
      router.push({ name: 'admin-login', query: { redirect: router.currentRoute.value.fullPath } }),
    )
  }
  const user = await ensureSession()
  if (to.meta.requiresAuth && !user)
    return { name: 'admin-login', query: { redirect: to.fullPath } }
  if (to.meta.guest && user) return { path: '/deltaio' }
  return true
})

// O painel não deve aparecer em buscadores nem mandar o endereço em Referer (também em
// public/_headers: X-Robots-Tag e Referrer-Policy, que valem desde o primeiro carregamento).
function setMeta(name, content) {
  let meta = document.querySelector(`meta[name="${name}"]`)
  if (!content) return meta?.remove()
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('name', name)
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', content)
}

function setAdminMeta(admin) {
  setMeta('robots', admin ? 'noindex, nofollow' : '')
  // Tirar a meta não desfaz a política; por isso o site volta para a de index.html.
  setMeta('referrer', admin ? 'no-referrer' : 'strict-origin')
}

// Antes de a URL mudar (beforeResolve vem depois de todos os beforeEach).
router.beforeResolve((to) => {
  setAnalyticsForPath(to.path)
})

router.afterEach((to) => {
  setAdminMeta(!!to.meta.admin)
  if (to.meta.admin) document.title = 'Painel | Delta.io'
})

export default router
