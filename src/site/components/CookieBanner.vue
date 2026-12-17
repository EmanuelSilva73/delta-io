<script setup>
import { onMounted, ref } from 'vue'
import { acceptCookies, cookiesOpen, initConsent } from '../consent'

// Aviso de cookies em todas as páginas do site. O GA só carrega depois do "Entendi".
// No celular aparece só a primeira frase; a seta mostra o restante do texto.
const mais = ref(false)
onMounted(initConsent)
</script>

<template>
  <div class="dl-site">
    <div v-if="cookiesOpen" role="region" aria-label="Aviso de cookies" class="dl-cookies">
      <div class="dl-cookies-in">
        <p id="dl-cookies-txt" class="dl-cookies-txt">
          Usamos cookies para melhorar sua experiência.
          <span class="dl-cookies-mais" :data-aberto="mais"
            >Ao clicar em <strong>Entendi</strong>, você concorda com o uso de cookies, conforme a
            nossa <a href="/politica-de-privacidade">Política de privacidade</a> e a LGPD.</span
          >
          <button
            type="button"
            class="dl-cookies-seta"
            :aria-expanded="mais"
            aria-controls="dl-cookies-txt"
            :aria-label="mais ? 'Mostrar menos' : 'Saiba mais sobre os cookies'"
            @click="mais = !mais"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
              :style="mais ? 'transform: rotate(180deg)' : ''"
            >
              <path d="M6 9l6 6 6-6"></path>
            </svg>
          </button>
        </p>
        <button class="hv-primary dl-cookies-ok" type="button" @click="acceptCookies">
          Entendi
        </button>
      </div>
    </div>
  </div>
</template>
