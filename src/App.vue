<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import './site/site.css'
import VLibras from './site/components/VLibras.vue'
import CookieBanner from './site/components/CookieBanner.vue'

// O painel (/deltaio) tem layout próprio. As páginas do site (src/site) já trazem
// topo e rodapé.
const route = useRoute()
const router = useRouter()
const isAdmin = computed(() => route.meta.admin === true)

// Links internos das páginas do site (<a href="/servicos">) navegam sem recarregar.
function onSiteClick(event) {
  if (event.defaultPrevented || event.button !== 0) return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = event.target.closest?.('a[href]')
  if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return
  const href = link.getAttribute('href')
  if (!href || !href.startsWith('/') || href.startsWith('//')) return
  // Âncora na mesma página: deixa o navegador rolar até ela.
  const [path, hash] = href.split('#')
  if (hash !== undefined && (path || '/') === route.path) return
  event.preventDefault()
  router.push(href)
}
</script>

<template>
  <v-app>
    <router-view v-if="isAdmin" />

    <template v-else>
      <div class="dl-site" @click="onSiteClick">
        <router-view />
      </div>
      <CookieBanner />
      <!-- Tradutor de Libras do governo federal -->
      <VLibras />
    </template>
  </v-app>
</template>
