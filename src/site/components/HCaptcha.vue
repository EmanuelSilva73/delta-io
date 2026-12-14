<script setup>
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

/**
 * hCaptcha do Web3Forms (plano gratuito). O widget cria, dentro do <form>, o campo
 * "h-captcha-response", enviado junto com o pedido. No painel do Web3Forms, escolha
 * hCaptcha em "Block Spam". Só aparece quando VITE_WEB3FORMS_KEY está definida.
 */
const SITEKEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2' // chave pública do plano gratuito do Web3Forms
const SCRIPT = 'https://js.hcaptcha.com/1/api.js?render=explicit&hl=pt'

let loading = null
function loadScript() {
  if (window.hcaptcha) return Promise.resolve(window.hcaptcha)
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const tag = document.createElement('script')
      tag.src = SCRIPT
      tag.async = true
      tag.onload = () => resolve(window.hcaptcha)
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
    const hcaptcha = await loadScript()
    if (box.value) widgetId = hcaptcha.render(box.value, { sitekey: SITEKEY })
  } catch {
    // sem o captcha o pedido ainda vai pelo WhatsApp
  }
})

onBeforeUnmount(() => {
  if (widgetId !== null) window.hcaptcha?.remove(widgetId)
})
</script>

<template>
  <div ref="box" class="h-captcha" style="min-height: 78px"></div>
</template>
