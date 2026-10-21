<script setup>
/**
 * Cajuína acenando (WebM com fundo transparente). Safari/iOS não mostram a transparência
 * do WebM e quem prefere menos movimento vê só a imagem estática (mesma regra do AuthShell).
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { mascot } from '../data/site'
import cajuinaVideo from '../assets/cajuina/cajuina-acenando.webm'
import cajuinaPoster from '../assets/cajuina/cajuina-acenando-poster.webp'

defineProps({ size: { type: Number, default: 240 } })

function supportsAlphaWebm() {
  const ua = navigator.userAgent
  const ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  if (ios || !/Chrome\/|Chromium\/|Firefox\//.test(ua)) return false
  return document.createElement('video').canPlayType('video/webm; codecs="vp9"') !== ''
}

const canAnimate = ref(false)
const reduceMotion = ref(false)
const showVideo = computed(() => canAnimate.value && !reduceMotion.value)
// Com o vídeo rodando, a imagem sai de baixo (o fundo do vídeo é transparente).
const playing = ref(false)

let motionQuery = null
const updateMotion = () => {
  reduceMotion.value = motionQuery.matches
}

onMounted(() => {
  canAnimate.value = supportsAlphaWebm()
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  updateMotion()
  motionQuery.addEventListener('change', updateMotion)
})

onBeforeUnmount(() => {
  motionQuery?.removeEventListener('change', updateMotion)
})
</script>

<template>
  <div class="cajuina" :style="{ '--cajuina-size': `${size}px` }">
    <div class="cajuina__frame">
      <img
        :src="cajuinaPoster"
        :alt="mascot.alt"
        class="cajuina__media"
        :class="{ 'cajuina__media--hidden': showVideo && playing }"
        width="480"
        height="480"
        decoding="async"
      >
      <video
        v-if="showVideo"
        class="cajuina__media"
        :src="cajuinaVideo"
        :poster="cajuinaPoster"
        width="480"
        height="480"
        autoplay
        muted
        loop
        playsinline
        disablepictureinpicture
        aria-hidden="true"
        @playing="playing = true"
      />
    </div>
  </div>
</template>

<style scoped>
.cajuina {
  position: relative;
  width: var(--cajuina-size);
  max-width: 100%;
  aspect-ratio: 470 / 518;
}

/* Recorte do quadro 720 x 720 (muita margem transparente), igual ao CajuinaCard do site. */
.cajuina__frame {
  position: absolute;
  top: -28.96%;
  left: -33.19%;
  z-index: 1;
  width: 153.19%;
  height: 139%;
}

.cajuina::before {
  position: absolute;
  inset: 12% 8% 4%;
  z-index: 0;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(1, 185, 224, 0.28), rgba(1, 185, 224, 0) 68%);
  filter: blur(8px);
  content: '';
}

.cajuina__media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.cajuina__media--hidden {
  opacity: 0; /* continua acessível (texto alternativo) */
}
</style>
