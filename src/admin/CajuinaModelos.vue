<script setup>
/**
 * Todos os modelos da Cajuína (SVG, ~4 KB cada) em rodízio com troca suave.
 * Quem prefere menos movimento vê só a Cajuína acenando, parada.
 * A versão mono-preto fica de fora: some sobre o fundo escuro do painel.
 */
import { onBeforeUnmount, onMounted, ref } from 'vue'

const files = import.meta.glob('../assets/cajuina/modelos/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})
const nameOf = (path) => path.split('/').pop().replace('cajuina-', '').replace('.svg', '').replace(/-/g, ' ')
const models = Object.entries(files)
  .map(([path, src]) => ({ src, name: nameOf(path) }))
  .sort((a, b) => (a.name === 'acenando' ? -1 : b.name === 'acenando' ? 1 : 0))

defineProps({ size: { type: Number, default: 120 }, interval: { type: Number, default: 2600 } })

const current = ref(0)
let timer = null
let motionQuery = null

function start(ms) {
  stop()
  if (motionQuery?.matches) {
    current.value = 0
    return
  }
  timer = setInterval(() => {
    current.value = (current.value + 1) % models.length
  }, ms)
}
function stop() {
  clearInterval(timer)
  timer = null
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  const restart = () => start(2600)
  motionQuery.addEventListener('change', restart)
  restart()
  onBeforeUnmount(() => {
    motionQuery.removeEventListener('change', restart)
    stop()
  })
})
</script>

<template>
  <div
    class="cajuina-models"
    :style="{ height: `${size}px`, width: `${Math.round(size * 0.84)}px` }"
    role="img"
    :aria-label="`Cajuína, mascote da Delta.io (${models[current].name})`"
  >
    <img
      v-for="(m, i) in models"
      :key="m.src"
      :src="m.src"
      alt=""
      class="cajuina-models__img"
      :class="{ 'is-on': i === current }"
      :loading="i === 0 ? 'eager' : 'lazy'"
      decoding="async"
    >
  </div>
</template>

<style scoped>
.cajuina-models {
  position: relative;
  flex: none;
}

.cajuina-models__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0;
  transform: translateY(6px) scale(0.96);
  transition: opacity 0.45s ease, transform 0.45s ease;
}

.cajuina-models__img.is-on {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .cajuina-models__img {
    transition: none;
    transform: none;
  }
}
</style>