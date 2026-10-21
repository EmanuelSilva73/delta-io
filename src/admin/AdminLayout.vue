<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'
import {
  VAppBar,
  VAppBarNavIcon,
  VBtn,
  VCard,
  VCardActions,
  VCardText,
  VCardTitle,
  VDialog,
  VDivider,
  VList,
  VListItem,
  VMain,
  VMenu,
  VNavigationDrawer,
  VSnackbar,
  VSpacer,
  VThemeProvider,
  VTooltip,
} from 'vuetify/components'
import './admin-theme.css'
import { resolvedTheme, setThemeMode, themeMode, toggleTheme, vuetifyTheme } from './adminTheme'
import AdminBrand from './AdminBrand.vue'
import { COLLECTIONS, byRoute } from './schema'
import { session, signOut } from './session'
import { answerConfirm, ui } from './ui'
import { DIRECTUS_URL } from './api'

const route = useRoute()
const router = useRouter()
const { smAndUp, xs, width: viewWidth, height: viewHeight } = useDisplay()
// Menu lateral fixo só a partir de 1024px (notebook / tablet deitado). Abaixo disso —
// celular em pé ou deitado e tablet em pé — vira gaveta com o botão de menu, e o conteúdo
// usa a largura toda. (No Vuetify 4 o "md" começa em 840px, cedo demais para um celular deitado.)
const mdAndUp = computed(() => viewWidth.value >= 1024)
// Celular deitado: barra mais baixa para sobrar espaço para o conteúdo.
const barHeight = computed(() => (viewHeight.value < 500 ? 52 : 64))
const drawer = ref(mdAndUp.value)
watch(mdAndUp, (wide) => (drawer.value = wide))
watch(
  () => route.fullPath,
  () => {
    if (!mdAndUp.value) drawer.value = false
  },
)

// Menu na mesma ordem do CMS: Sobre a Delta.io, Blog, Clientes e feedbacks (grupo), Projetos.
const menu = computed(() => {
  const items = []
  let group = null
  for (const c of COLLECTIONS) {
    // Grupos (ex.: Clientes e Depoimentos) ficam entre divisores discretos, sem título.
    if ((c.group || null) !== group && items.length) items.push({ divider: true, key: `d-${items.length}` })
    group = c.group || null
    items.push({
      title: c.label,
      icon: c.icon,
      to: { path: `/deltaio/${c.route}` },
    })
  }
  return items
})

// Item ativo: a seção e suas telas filhas (/deltaio/blog/novo, /deltaio/blog/12); Início só na rota exata.
const isDashboard = computed(() => route.name === 'admin-dashboard')
function isActive(item) {
  const base = item.to.path
  return route.path === base || route.path.startsWith(`${base}/`)
}

// Trilha no topo: "deltaio / blog".
const crumb = computed(() => {
  const section = route.path.split('/')[2]
  return byRoute[section]?.label.toLowerCase() || 'início'
})

const userName = computed(() => {
  const u = session.user
  if (!u) return ''
  return [u.first_name, u.last_name].filter(Boolean).join(' ') || u.email
})

const initials = computed(() => {
  const u = session.user
  if (!u) return ''
  const parts = [u.first_name, u.last_name].filter(Boolean)
  const letters = parts.length ? parts.map((p) => p[0]) : [u.email?.[0] || '?']
  return letters.slice(0, 2).join('').toUpperCase()
})

// Classe com as variáveis de cor do tema (admin-theme.css) e "color-scheme" para os
// campos nativos (data, barras de rolagem) acompanharem o tema.
const themeClass = computed(() => `admin-theme-${resolvedTheme.value}`)
const isLight = computed(() => resolvedTheme.value === 'light')
const themeLabel = computed(() => (isLight.value ? 'Tema escuro' : 'Tema claro'))
const followSystem = computed(() => themeMode.value === 'system')

function toggleSystem() {
  setThemeMode(followSystem.value ? resolvedTheme.value : 'system')
}

// "viewport-fit=cover" só no painel: libera env(safe-area-inset-*) para a barra de salvar
// e as laterais respeitarem o entalhe/barra de gestos do iPhone. O site público não muda.
const viewportMeta = document.querySelector('meta[name="viewport"]')
const viewportBase = viewportMeta?.getAttribute('content') || ''
onMounted(() => {
  if (viewportMeta && !viewportBase.includes('viewport-fit')) {
    viewportMeta.setAttribute('content', `${viewportBase}, viewport-fit=cover`)
  }
})

// Ao sair do painel (ex.: login), devolve o fundo e o viewport da página ao padrão.
onBeforeUnmount(() => {
  document.documentElement.style.backgroundColor = ''
  document.documentElement.style.colorScheme = ''
  viewportMeta?.setAttribute('content', viewportBase)
})

async function exit() {
  await signOut()
  router.push({ name: 'admin-login' })
}
</script>

<template>
  <v-theme-provider :theme="vuetifyTheme">
    <v-navigation-drawer
      v-model="drawer"
      :permanent="mdAndUp"
      :width="xs ? 288 : 264"
      :touchless="mdAndUp"
      class="admin-drawer"
      :class="themeClass"
      border="0"
    >
      <div class="admin-drawer__head">
        <router-link :to="{ name: 'admin-dashboard' }" class="admin-drawer__brand">
          <AdminBrand />
        </router-link>
        <v-btn
          v-if="!mdAndUp"
          icon="mdi-close"
          variant="text"
          class="admin-drawer__close"
          aria-label="Fechar menu"
          @click="drawer = false"
        />
      </div>

      <nav aria-label="Seções do painel">
        <v-list density="comfortable" nav color="primary" class="admin-nav">
          <v-list-item
            prepend-icon="mdi-view-dashboard-outline"
            title="Início"
            :to="{ name: 'admin-dashboard' }"
            exact
            :active="isDashboard"
            :aria-current="isDashboard ? 'page' : undefined"
          />
          <template v-for="item in menu" :key="item.key || item.title">
            <v-divider v-if="item.divider" class="admin-nav__divider" role="presentation" />
            <v-list-item
              v-else
              :prepend-icon="item.icon"
              :title="item.title"
              :to="item.to"
              :active="isActive(item)"
              :aria-current="isActive(item) ? 'page' : undefined"
            />
          </template>
        </v-list>
      </nav>

      <template #append>
        <v-list density="compact" nav class="admin-nav admin-nav--foot">
          <v-list-item
            prepend-icon="mdi-open-in-new"
            title="Ver o site"
            href="/"
            target="_blank"
            rel="noopener"
          />
          <v-list-item
            prepend-icon="mdi-tune-variant"
            title="Painel avançado"
            subtitle="Configurações do servidor"
            :href="`${DIRECTUS_URL}/admin`"
            target="_blank"
            rel="noopener"
          />
        </v-list>
      </template>
    </v-navigation-drawer>

    <v-app-bar flat :height="barHeight" class="admin-bar" :class="themeClass">
      <v-app-bar-nav-icon
        v-if="!mdAndUp"
        aria-label="Abrir menu"
        :aria-expanded="drawer"
        @click="drawer = !drawer"
      />
      <router-link v-if="!mdAndUp" :to="{ name: 'admin-dashboard' }" class="admin-bar__brand">
        <AdminBrand compact />
      </router-link>
      <p v-if="smAndUp" class="admin-bar__crumb mono" :title="`deltaio / ${crumb}`">
        <span>deltaio</span> / <strong>{{ crumb }}</strong
        ><span class="cursor">_</span>
      </p>
      <v-spacer />
      <v-tooltip :text="themeLabel" location="bottom">
        <template #activator="{ props: tip }">
          <v-btn
            v-bind="tip"
            :icon="isLight ? 'mdi-weather-night' : 'mdi-white-balance-sunny'"
            variant="text"
            class="admin-theme-btn"
            :aria-label="`Mudar para ${themeLabel.toLowerCase()}`"
            @click="toggleTheme"
          />
        </template>
      </v-tooltip>
      <v-menu location="bottom end">
        <template #activator="{ props: menuProps }">
          <v-btn
            v-bind="menuProps"
            variant="text"
            class="admin-user text-none"
            :aria-label="`Conta de ${userName}`"
          >
            <span class="admin-user__avatar" aria-hidden="true">{{ initials }}</span>
            <span class="admin-user__name d-none d-sm-inline">{{ userName }}</span>
          </v-btn>
        </template>
        <v-list density="compact" min-width="230">
          <v-list-item :title="userName" :subtitle="session.user?.email" />
          <v-divider />
          <v-list-item
            :prepend-icon="
              followSystem ? 'mdi-checkbox-marked-outline' : 'mdi-checkbox-blank-outline'
            "
            title="Tema do sistema"
            subtitle="Claro ou escuro conforme o aparelho"
            role="menuitemcheckbox"
            :aria-checked="followSystem"
            @click="toggleSystem"
          />
          <v-list-item prepend-icon="mdi-logout" title="Sair" @click="exit" />
        </v-list>
      </v-menu>
    </v-app-bar>

    <v-main class="admin-main" :class="themeClass" :style="{ colorScheme: resolvedTheme }">
      <div class="admin-main__glow" aria-hidden="true" />
      <div class="admin-page">
        <!-- Remonta a tela ao trocar de endereço (ex.: "novo" -> item criado). -->
        <router-view :key="route.path" />
      </div>
    </v-main>

    <v-snackbar
      v-model="ui.toast.show"
      :color="ui.toast.color"
      :timeout="ui.toast.timeout"
      :location="smAndUp ? 'bottom right' : 'bottom'"
      class="admin-toast"
    >
      {{ ui.toast.text }}
      <template #actions>
        <v-btn
          variant="text"
          aria-label="Fechar aviso"
          icon="mdi-close"
          @click="ui.toast.show = false"
        />
      </template>
    </v-snackbar>

    <v-dialog
      :model-value="ui.confirm.show"
      max-width="440"
      class="admin-dialog-wrap"
      @update:model-value="answerConfirm(false)"
    >
      <v-card class="admin-dialog" :class="themeClass" border>
        <v-card-title class="text-wrap">{{ ui.confirm.title }}</v-card-title>
        <v-card-text v-if="ui.confirm.text">{{ ui.confirm.text }}</v-card-text>
        <v-card-actions class="admin-dialog__actions">
          <v-spacer />
          <v-btn class="text-none" @click="answerConfirm(false)">Cancelar</v-btn>
          <v-btn
            :color="ui.confirm.danger ? 'error' : 'primary'"
            variant="flat"
            class="text-none"
            @click="answerConfirm(true)"
          >
            {{ ui.confirm.confirmText }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-theme-provider>
</template>

<style scoped>
/* Fundo do app inteiro enquanto o painel está aberto (evita faixa branca ao rolar). */
:global(.v-application:has(.admin-main)) {
  background: var(--dx-bg);
}

.admin-drawer {
  background: var(--dx-drawer) !important;
  border-right: 1px solid var(--dx-line) !important;
}

.admin-drawer__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: env(safe-area-inset-top, 0px);
  padding-left: env(safe-area-inset-left, 0px);
}

.admin-drawer__brand {
  display: block;
  padding: 20px 20px 18px;
  color: inherit;
  text-decoration: none;
}

.admin-drawer__close {
  margin-right: 8px;
  color: var(--dx-text-muted);
}

.admin-drawer :deep(.v-navigation-drawer__append) {
  padding-bottom: env(safe-area-inset-bottom, 0px);
}

.admin-nav {
  padding: 4px 12px;
  background: transparent;
}

.admin-nav :deep(.v-list-item) {
  min-height: 44px;
  border-radius: 10px;
  color: var(--dx-text);
}

.admin-nav :deep(.v-list-item:hover) {
  color: var(--dx-text-strong);
}

/* Tela atual: fundo ciano suave, barra à esquerda e texto mais forte. */
.admin-nav :deep(.v-list-item--active) {
  color: var(--dx-text-strong);
  background: rgba(1, 185, 224, 0.14);
  box-shadow: inset 3px 0 0 #01b9e0;
}
.admin-nav :deep(.v-list-item--active .v-icon) {
  color: #01b9e0;
  opacity: 1;
}
.admin-nav :deep(.v-list-item--active .v-list-item-title) {
  font-weight: 600;
}
.admin-nav :deep(.v-list-item--active > .v-list-item__overlay) {
  opacity: 0;
}

/* Todos os itens com a mesma caixa de ícone: ícones e textos numa coluna só. */
.admin-nav :deep(.v-list-item) {
  padding-inline: 12px !important;
}
.admin-nav :deep(.v-list-item__prepend) {
  width: 38px;
  min-width: 38px;
  justify-content: flex-start;
}
.admin-nav :deep(.v-list-item__prepend > .v-list-item__spacer) {
  display: none;
}
.admin-nav :deep(.v-list-item__prepend .v-icon) {
  font-size: 22px;
  width: 24px;
}

.admin-nav :deep(.v-list-item-title) {
  font-size: 0.92rem;
  font-weight: 500;
}

.admin-nav :deep(.v-list-item__spacer) {
  width: 14px !important;
}

.admin-nav__divider {
  margin: 8px 12px;
  opacity: 1;
  border-color: var(--dx-line);
}

.admin-nav--foot {
  padding-bottom: 14px;
  border-top: 1px solid var(--dx-line);
}

.admin-nav--foot :deep(.v-list-item-subtitle) {
  font-size: 0.75rem;
}

.admin-bar {
  background: var(--dx-bar) !important;
  border-bottom: 1px solid var(--dx-line);
  backdrop-filter: blur(10px);
}

.admin-bar :deep(.v-toolbar__content) {
  gap: 2px;
  min-width: 0;
  padding-right: max(8px, env(safe-area-inset-right, 0px));
  padding-left: max(4px, env(safe-area-inset-left, 0px));
}

.admin-bar__brand {
  display: flex;
  flex: none;
  align-items: center;
  min-height: 44px;
  color: inherit;
  text-decoration: none;
}

/* Trilha "deltaio / seção_": encolhe com reticências em telas estreitas. */
.admin-bar__crumb {
  flex: 0 1 auto;
  min-width: 0;
  margin: 0 0 0 24px;
  overflow: hidden;
  color: var(--dx-text-soft);
  font-size: 0.85rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.admin-bar__brand + .admin-bar__crumb {
  margin-left: 16px;
  padding-left: 16px;
  border-left: 1px solid var(--dx-line);
}

.admin-bar__crumb strong {
  color: var(--dx-text-hi);
  font-weight: 500;
}

.admin-theme-btn {
  color: var(--dx-text);
}

.admin-user {
  flex: none;
  height: 44px !important;
  min-width: 44px !important;
  padding: 0 6px !important;
}

.admin-user__avatar {
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--dx-avatar-border);
  border-radius: 50%;
  background: var(--dx-avatar-bg);
  color: var(--dx-link);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
}

.admin-user__name {
  margin-left: 10px;
  color: var(--dx-text);
  font-weight: 500;
}

.admin-main {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  overflow-x: clip; /* nada passa da largura da tela (sem rolagem lateral) */
  background-color: var(--dx-bg);
  background-image: radial-gradient(circle, var(--dx-dot) 1.2px, transparent 1.7px);
  background-size: 22px 22px;
  background-repeat: repeat;
  color: var(--dx-text-hi);
}

/* Brilhos ciano/teal do fundo do site, presos à janela. */
.admin-main__glow {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(640px 420px at 88% -6%, var(--dx-glow-a), transparent 70%),
    radial-gradient(560px 420px at 18% 108%, var(--dx-glow-b), transparent 70%);
}

.admin-page {
  position: relative;
  z-index: 1;
  max-width: 1680px; /* usa a área toda; só limita em monitores muito largos */
  margin: 0 auto;
  padding: 24px max(16px, env(safe-area-inset-right, 0px))
    calc(48px + env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
}

.admin-dialog {
  background: var(--dx-surface) !important;
}

@media (min-width: 600px) {
  .admin-page {
    padding: 32px 28px calc(64px + env(safe-area-inset-bottom, 0px));
  }
}

@media (min-width: 960px) {
  .admin-page {
    padding: 40px 40px 96px;
  }
}

/* Celular: diálogo de confirmação ocupa a largura com margem e botões grandes lado a lado. */
@media (max-width: 599.98px) {
  :global(.admin-dialog-wrap > .v-overlay__content) {
    width: calc(100% - 24px) !important;
    max-width: none !important;
    margin: 12px !important;
  }

  .admin-dialog :deep(.v-card-title) {
    font-size: 1.1rem;
    line-height: 1.35;
  }

  .admin-dialog__actions {
    gap: 8px;
    padding: 8px 16px 16px !important;
  }

  .admin-dialog__actions > :deep(.v-spacer) {
    display: none;
  }

  .admin-dialog__actions > :deep(.v-btn) {
    flex: 1 1 0;
    min-height: 48px;
    margin: 0 !important;
  }

  :global(.admin-toast .v-snackbar__wrapper) {
    margin-bottom: calc(8px + env(safe-area-inset-bottom, 0px));
  }
}
</style>
