<script setup>
/**
 * Logo da Delta.io: quadrado arredondado com o prompt ">_" em ciano e o nome "Delta.io".
 * - variant "light": para fundos claros (quadrado escuro, nome escuro)
 * - variant "dark": para fundos escuros (quadrado branco, nome branco), igual ao logo original
 */
defineProps({
  variant: { type: String, default: 'light' },
  size: { type: Number, default: 40 },
})
</script>

<template>
  <span
    class="dl-logo"
    :style="`display: inline-flex; align-items: center; gap: ${Math.round(size * 0.3)}px`"
  >
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 100 100"
      aria-hidden="true"
      style="flex: none; display: block"
    >
      <rect width="100" height="100" rx="13" :fill="variant === 'dark' ? '#FFFFFF' : '#0B1220'" />
      <path
        d="M20.7 29.3 41.5 50 20.7 70.7"
        fill="none"
        stroke="#01B8E0"
        stroke-width="9"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path d="M55 70.7H79.3" stroke="#01B8E0" stroke-width="9" stroke-linecap="round" />
    </svg>
    <span
      :style="`font-family: Montserrat, Inter, system-ui, sans-serif; font-weight: 500; font-size: ${Math.round(size * 0.58)}px; letter-spacing: -0.01em; line-height: 1; color: ${variant === 'dark' ? '#FFFFFF' : '#0B1220'}`"
      >Delta.io</span
    >
  </span>
</template>
