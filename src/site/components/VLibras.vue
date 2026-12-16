<script setup>
import { onMounted } from 'vue'

/**
 * VLibras: tradutor oficial do governo federal de Português para Libras.
 * O script vem de vlibras.gov.br e é carregado uma vez só, depois que o site abre.
 */
const SCRIPT = 'https://vlibras.gov.br/app/vlibras-plugin.js'
const APP = 'https://vlibras.gov.br/app'

onMounted(() => {
  if (window.__dlVLibras) return
  window.__dlVLibras = true
  const tag = document.createElement('script')
  tag.src = SCRIPT
  tag.async = true
  tag.onload = () => {
    if (!window.VLibras) return
    new window.VLibras.Widget(APP)
    // O widget inicia no evento "load" da página; num site de página única ele já passou.
    if (document.readyState === 'complete' && typeof window.onload === 'function') window.onload()
  }
  document.body.appendChild(tag)
})
</script>

<template>
  <div vw class="enabled">
    <div vw-access-button class="active"></div>
    <div vw-plugin-wrapper>
      <div class="vw-plugin-top-wrapper"></div>
    </div>
  </div>
</template>
