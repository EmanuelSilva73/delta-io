<script setup>
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

/**
 * Cloudflare Turnstile: confirma que quem envia é uma pessoa, quase sempre sem nenhuma ação.
 * O widget cria, dentro do <form>, o campo "cf-turnstile-response", conferido no Worker
 * (worker/index.js). Só aparece quando VITE_TURNSTILE_SITEKEY está definida.
 */
const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
const SITEKEY = import.meta.env.VITE_TURNSTILE_SITEKEY

let loading = null
function loadScript() {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const tag = document.createElement('script')
      tag.src = SCRIPT
      tag.async = true
      tag.onload = () => resolve(window.turnstile)
      tag.onerror = reject
      document.head.appendChild(tag)
    })
  }
  return loading
}

const box = useTemplateRef('box')
let widgetId = null

onMounted(async () => {
  try {
    const turnstile = await loadScript()
    if (box.value) {
      widgetId = turnstile.render(box.value, {
        sitekey: SITEKEY,
        language: 'pt-br',
        theme: 'light',
        // Largura do formulário: 'flexible' ocupa a linha toda; em telas muito estreitas, 'compact'
        size: box.value.clientWidth < 300 ? 'compact' : 'flexible',
      })
    }
  } catch {
    // sem a verificação o pedido ainda vai pelo WhatsApp
  }
})

onBeforeUnmount(() => {
  if (widgetId !== null) window.turnstile?.remove(widgetId)
})
</script>

<template>
  <div ref="box" style="min-height: 65px"></div>
</template>
