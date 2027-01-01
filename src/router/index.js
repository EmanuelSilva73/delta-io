import { createRouter } from 'vue-router'
import { setAnalyticsForPath } from '../analytics'
import { carregarArtigo } from '../site/blog'
import { siteRoutes } from '../site/routes'
import { stashResetToken } from '../admin/resetToken'

// Site público: páginas em src/site (geradas a partir do design), com título e descrição
// em src/site/routes.js. A home usa âncoras (#servicos, #para-quem, #contato...).
// Contatos e redes vêm de "Sobre a Delta.io" no Directus ou, sem ele, de src/data/site.js.
// /deltaio é o painel de edição (src/admin): login do Directus, fora dos buscadores.
const ADMIN_LISTS = ':section(blog|clientes|depoimentos|projetos)'
const FormView = () => import('../admin/views/FormView.vue')

/**
 * Cria o roteador. No navegador recebe createWebHistory (src/main.js); na pré-renderização
 * do build, createMemoryHistory (src/entry-server.js).
 */
export function createAppRouter(history) {
  const router = createRouter({
    history,
    routes: [
      ...siteRoutes,
      {
        path: '/blog/:slug',
        name: 'site-artigo',
        component: () => import('../site/pages/ArtigoPage.vue'),
      },
      // Projetos saiu do site público.
      { path: '/projetos/:slug?', redirect: '/' },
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
          {
            path: `${ADMIN_LISTS}/:id(\\d+)`,
            name: 'admin-edit',
            component: FormView,
            props: true,
          },
        ],
      },
      {
        path: '/deltaio/:pathMatch(.*)*',
        redirect: '/deltaio',
      },
      {
        // Endereço inexistente: página 404 (o servidor responde 404 com dist/404.html).
        path: '/:pathMatch(.*)*',
        name: 'site-404',
        component: () => import('../site/pages/NaoEncontradaPage.vue'),
        meta: {
          title: 'Página não encontrada | Delta.io',
          description: 'O endereço procurado não existe no site da Delta.io.',
          noindex: true,
        },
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

  // Artigo do blog: carrega o texto e define título e descrição antes de abrir a página.
  router.beforeEach(async (to) => {
    if (to.name !== 'site-artigo') return true
    const artigo = await carregarArtigo(to.params.slug)
    if (!artigo) {
      return {
        name: 'site-404',
        params: { pathMatch: to.path.slice(1).split('/') },
        replace: true,
      }
    }
    Object.assign(to.meta, {
      artigo,
      title: `${artigo.titulo} | Delta.io`,
      description: artigo.resumo,
    })
    return true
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
        router.push({
          name: 'admin-login',
          query: { redirect: router.currentRoute.value.fullPath },
        }),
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
    if (typeof document === 'undefined') return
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
    if (typeof document === 'undefined') return
    setAdminMeta(!!to.meta.admin)
    if (to.meta.admin) {
      document.title = 'Painel | Delta.io'
      return
    }
    // SEO de cada página do site (src/site/routes.js)
    if (to.meta.title) document.title = to.meta.title
    if (to.meta.description) setMeta('description', to.meta.description)
    setMeta('robots', to.meta.noindex ? 'noindex' : '')
    setCanonical(to.meta.noindex ? '' : SITE_URL + (to.path === '/' ? '/' : to.path))
  })

  return router
}

const SITE_URL = 'https://deltaio.com.br'

function setCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]')
  if (!href) return link?.remove()
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}
