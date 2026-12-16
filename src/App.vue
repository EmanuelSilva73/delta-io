<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppNavbar from './components/AppNavbar.vue'
import AppFooter from './components/AppFooter.vue'
import CookieConsent from './components/CookieConsent.vue'

// O painel (/deltaio) tem layout próprio, sem o menu e o rodapé do site.
const route = useRoute()
const isAdmin = computed(() => route.meta.admin === true)
</script>

<template>
  <v-app>
    <router-view v-if="isAdmin" />

    <template v-else>
      <AppNavbar />

      <v-main>
        <router-view />
        <AppFooter />
      </v-main>

      <CookieConsent />
    </template>
  </v-app>
</template>
