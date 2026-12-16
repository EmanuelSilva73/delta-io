<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { mascot } from '../data/site'
import videoSrc from '../assets/cajuina/cajuina-acenando.webm'
import posterSrc from '../assets/cajuina/cajuina-acenando-poster.webp'

// Mascote fixa no site: textos em site.js (mascot) e arquivos em src/assets/cajuina.

// O WebM tem fundo transparente (VP9 com alfa). Chrome, Edge e Firefox mostram a
// transparência; o Safari (e qualquer navegador no iOS) não, então lá fica a imagem.
function supportsAlphaWebm() {
  const ua = navigator.userAgent
  const ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  if (ios || !/Chrome\/|Chromium\/|Firefox\//.test(ua)) return false
  return document.createElement('video').canPlayType('video/webm; codecs="vp9"') !== ''
}

const root = ref(null)
const video = ref(null)
const canAnimate = ref(false)
const reduceMotion = ref(false)
// O vídeo só é carregado quando o cartão chega perto da tela.
const nearView = ref(false)

const showVideo = computed(() => canAnimate.value && !reduceMotion.value && nearView.value)

let observer = null
let motionQuery = null
const updateMotion = () => {
  reduceMotion.value = motionQuery.matches
}

onMounted(() => {
  canAnimate.value = supportsAlphaWebm()
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  updateMotion()
  motionQuery.addEventListener('change', updateMotion)

  // Fora da tela o vídeo pausa para não gastar processamento.
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        nearView.value = true
        video.value?.play().catch(() => {})
      } else {
        video.value?.pause()
      }
    },
    { rootMargin: '200px 0px' },
  )
  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  motionQuery?.removeEventListener('change', updateMotion)
})
</script>

<template>
  <aside ref="root" class="cajuina" :aria-label="mascot.label">
    <p v-if="mascot.greeting" class="cajuina-bubble mono">{{ mascot.greeting }}</p>

    <div class="cajuina-media">
      <div class="cajuina-frame">
        <img
          :src="posterSrc"
          :alt="mascot.alt"
          class="cajuina-poster"
          width="480"
          height="480"
          loading="lazy"
          decoding="async"
        >
        <video
          v-if="showVideo"
          ref="video"
          class="cajuina-video"
          :src="videoSrc"
          :poster="posterSrc"
          width="480"
          height="480"
          autoplay
          muted
          loop
          playsinline
          disablepictureinpicture
          aria-hidden="true"
        />
      </div>
    </div>

    <span class="cajuina-tag mono">{{ mascot.label }}</span>
  </aside>
</template>

<style scoped>
/* Cartão escuro: o fundo transparente do vídeo se funde a ele. */
.cajuina {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-width: 0;
  padding: 32px;
  border: 1px solid var(--delta-border);
  border-radius: 20px;
  background: var(--delta-card);
}

/*
 * O quadro do vídeo (720 x 720) tem muita margem transparente: a Cajuína, com o
 * aceno, ocupa x 174-608 e y 166-652. Esta janela mostra só o recorte
 * x 156-626 / y 150-668 (470 x 518), e o vídeo fica ampliado e deslocado dentro dela.
 */
.cajuina-media {
  position: relative;
  width: min(100%, 460px);
  aspect-ratio: 470 / 518;
  overflow: hidden;
}

.cajuina-frame {
  position: absolute;
  top: -28.96%;
  left: -33.19%;
  width: 153.19%;
  height: 139%;
}

/* Imagem e vídeo no mesmo lugar: o vídeo entra por cima sem mudar o tamanho */
.cajuina-poster,
.cajuina-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* Balão de fala da Cajuína */
.cajuina-bubble {
  position: relative;
  margin: 0;
  padding: 10px 16px;
  border: 1px solid #2c3337;
  border-radius: 12px;
  background: var(--delta-card-2);
  color: #e6eaed;
  font-size: 0.9rem;
}

.cajuina-bubble::after {
  content: '';
  position: absolute;
  bottom: -7px;
  left: 50%;
  width: 12px;
  height: 12px;
  border-right: 1px solid #2c3337;
  border-bottom: 1px solid #2c3337;
  background: var(--delta-card-2);
  transform: translateX(-50%) rotate(45deg);
}

/* Mesmo estilo das tags de tecnologia da página de projeto */
.cajuina-tag {
  padding: 5px 12px;
  border: 1px solid #2c3337;
  border-radius: 999px;
  background: var(--delta-card);
  color: var(--delta-cyan-light);
  font-size: 0.85rem;
  font-weight: 600;
  text-align: center;
}

@media (max-width: 600px) {
  .cajuina {
    gap: 16px;
    padding: 24px;
  }
}
</style>
