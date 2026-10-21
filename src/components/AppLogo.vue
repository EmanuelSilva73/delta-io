<script setup>
import { computed, ref } from 'vue'
import { site } from '../data/site'
import { useSectionHref } from '../composables/useSectionHref'

const props = defineProps({
  size: { type: Number, default: 30 },
  // Rodapé: usa o logo alternativo (se não houver, o principal).
  alternate: { type: Boolean, default: false },
})

const sectionHref = useSectionHref()

// Logo de imagem (site.logo em site.js); sem ele (ou se não carregar), o logo em texto.
const imageFailed = ref(false)
const image = computed(() => {
  if (imageFailed.value) return null
  return props.alternate ? site.logo_alt || site.logo : site.logo
})

const brand = `${site.name}${site.tld}`
</script>

<template>
  <a :href="sectionHref('#inicio')" class="logo" :aria-label="`${brand} - início`">
    <img
      v-if="image"
      :src="image"
      :alt="brand"
      class="logo-image"
      :style="{ height: `${size}px` }"
      @error="imageFailed = true"
    >
    <template v-else>
      <span class="logo-mark" :style="{ width: `${size}px`, height: `${size}px` }">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 7.5 10.5 12 6 16.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M13 16.5h5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
        </svg>
      </span>
      <span class="logo-text">{{ site.name }}<span class="logo-tld">{{ site.tld }}</span></span>
    </template>
  </a>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #ffffff;
  text-decoration: none;
  flex-shrink: 0;
}

.logo-image {
  display: block;
  width: auto;
  max-width: 180px;
  object-fit: contain;
}

.logo-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #3a4146;
  border-radius: 6px;
  background: #000000;
  color: var(--delta-cyan);
}

.logo-mark svg {
  width: 78%;
  height: 78%;
}

.logo-text {
  font-size: 1.3rem;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.logo-tld {
  font-weight: 300;
}
</style>
