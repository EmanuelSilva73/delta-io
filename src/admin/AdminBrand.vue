<script setup>
/** Logo da Delta.io no painel (mesmo desenho das telas de login), em versão para fundo escuro. */
import { site } from '../data/site'

defineProps({ compact: { type: Boolean, default: false } })
</script>

<template>
  <span class="brand" :class="{ 'brand--compact': compact }">
    <span class="brand__mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M6 7.5 10.5 12 6 16.5"
          stroke="currentColor"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path d="M13 16.5h5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
      </svg>
    </span>
    <span class="brand__text">
      <span class="brand__name"
        >{{ site.name }}<span class="brand__tld">{{ site.tld }}</span></span
      >
      <small v-if="!compact" class="brand__tag mono">&gt; painel</small>
    </span>
  </span>
</template>

<style scoped>
.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--dx-text-strong);
}

.brand__mark {
  display: inline-grid;
  flex: none;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid #2c3337;
  border-radius: 9px;
  background: #000000;
  color: var(--dx-accent);
  box-shadow: 0 0 24px rgba(1, 185, 224, 0.18);
}

.brand__mark svg {
  width: 78%;
  height: 78%;
}

.brand__text {
  display: grid;
  line-height: 1.15;
}

.brand__name {
  font-size: 1.32rem;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.brand__tld {
  font-weight: 300;
}

.brand__tag {
  color: var(--dx-text-soft);
  font-size: 0.75rem;
}

.brand--compact .brand__mark {
  width: 32px;
  height: 32px;
  border-radius: 8px;
}

.brand--compact .brand__name {
  font-size: 1.1rem;
}
</style>
