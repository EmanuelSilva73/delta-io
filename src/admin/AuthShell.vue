<script setup>
/**
 * Moldura das telas sem login do painel (entrar, esqueci a senha, redefinir senha):
 * à esquerda a Cajuína no fundo escuro do site, à direita o formulário (slot).
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { VMain } from 'vuetify/components'
import { mascot, site } from '../data/site'
import cajuinaVideo from '../assets/cajuina/cajuina-acenando.webm'
import cajuinaPoster from '../assets/cajuina/cajuina-acenando-poster.webp'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})

// O WebM da Cajuína tem fundo transparente (VP9 com alfa). Safari e iOS não mostram a
// transparência, então lá (e com movimento reduzido) fica só a imagem.
function supportsAlphaWebm() {
  const ua = navigator.userAgent
  const ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  if (ios || !/Chrome\/|Chromium\/|Firefox\//.test(ua)) return false
  return document.createElement('video').canPlayType('video/webm; codecs="vp9"') !== ''
}

const canAnimate = ref(false)
const reduceMotion = ref(false)
const showVideo = computed(() => canAnimate.value && !reduceMotion.value)

let motionQuery = null
const updateMotion = () => {
  reduceMotion.value = motionQuery.matches
}

onMounted(() => {
  // O fundo do tema do painel (public/admin-theme-boot.js) não vale nas telas de login.
  document.documentElement.style.backgroundColor = ''
  document.documentElement.style.colorScheme = ''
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
  <v-main class="login">
    <div class="login__split">
      <section class="login__welcome dot-grid" aria-label="Boas-vindas">
        <div class="login__welcome-inner">
          <div class="login__mascot">
            <div class="login__mascot-frame">
              <img
                :src="cajuinaPoster"
                :alt="mascot.alt"
                class="login__mascot-media"
                width="480"
                height="480"
                decoding="async"
              >
              <video
                v-if="showVideo"
                class="login__mascot-media"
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
              />
            </div>
          </div>
          <p class="login__hello">
            Olá! Bem-vindo ao painel da Delta.io<span class="cursor cursor--blink">_</span>
          </p>
        </div>
      </section>

      <section class="login__panel">
        <div class="login__form">
          <div class="login__brand">
            <span class="login__mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 7.5 10.5 12 6 16.5"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13 16.5h5"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                />
              </svg>
            </span>
            <!-- flex: sem espaço entre "Delta" e ".io" -->
            <span class="login__name">
              <span>{{ site.name }}</span>
              <span class="login__tld">{{ site.tld }}</span>
            </span>
          </div>

          <h1 class="login__title" :class="{ 'login__title--alone': !subtitle }">{{ title }}</h1>
          <p v-if="subtitle" class="login__subtitle">{{ subtitle }}</p>

          <slot />
        </div>
      </section>
    </div>
  </v-main>
</template>

<style scoped>
.login {
  background: #ffffff;
}

/* O Edge desenha um "olho" próprio nos campos de senha; o do formulário já faz isso. */
.login :deep(input::-ms-reveal),
.login :deep(input::-ms-clear) {
  display: none;
}

.login__split {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  min-height: 100vh;
  min-height: 100dvh;
}

/* Lado esquerdo: mesmo fundo escuro do topo do site (grade de pontos + brilho ciano) */
.login__welcome {
  position: relative;
  display: grid;
  place-items: center;
  padding: 48px 32px;
  color: #ffffff;
  overflow: hidden;
}

.login__welcome::before {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 50% 42%, rgba(1, 185, 224, 0.22), transparent 55%),
    radial-gradient(circle at 12% 100%, rgba(0, 112, 138, 0.35), transparent 45%);
  content: '';
  pointer-events: none;
}

.login__welcome-inner {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  width: 100%;
}

/* Recorte do quadro 720 x 720 do vídeo (mesmo do cartão da Cajuína no site) */
.login__mascot {
  position: relative;
  width: min(78%, 420px);
  aspect-ratio: 470 / 518;
  overflow: hidden;
}

.login__mascot-frame {
  position: absolute;
  top: -28.96%;
  left: -33.19%;
  width: 153.19%;
  height: 139%;
}

.login__mascot-media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.login__hello {
  margin: 0;
  max-width: 440px;
  font-size: clamp(1.35rem, 2.2vw, 1.9rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
  text-align: center;
}

/* Lado direito: formulário */
.login__panel {
  display: grid;
  place-items: center;
  padding: 48px 32px;
  background: #ffffff;
}

.login__form {
  width: 100%;
  max-width: 380px;
}

.login__brand {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 40px;
  color: var(--delta-text);
}

.login__mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 1px solid #3a4146;
  border-radius: 9px;
  background: #000000;
  color: var(--delta-cyan);
}

.login__mark svg {
  width: 78%;
  height: 78%;
}

.login__name {
  display: inline-flex;
  font-size: 1.95rem;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.login__tld {
  font-weight: 300;
}

.login__title {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.login__title--alone {
  margin-bottom: 20px;
}

.login__subtitle {
  margin: 6px 0 28px;
  color: var(--delta-text-muted);
  font-size: 0.95rem;
}

/* Celular e tablet em pé: Cajuína menor em uma faixa no topo, formulário embaixo */
@media (max-width: 900px) {
  .login__split {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;
  }

  .login__welcome {
    padding: 24px 20px 20px;
  }

  .login__welcome-inner {
    flex-direction: row;
    justify-content: center;
    gap: 16px;
  }

  .login__mascot {
    flex: none;
    width: 112px;
  }

  .login__hello {
    max-width: 220px;
    font-size: 1.1rem;
    text-align: left;
  }

  .login__panel {
    place-items: start center;
    padding: 32px 20px 40px;
  }

  .login__brand {
    gap: 12px;
    margin-bottom: 28px;
  }

  .login__mark {
    width: 42px;
    height: 42px;
    border-radius: 8px;
  }

  .login__name {
    font-size: 1.7rem;
  }

  .login__title {
    font-size: 1.5rem;
  }
}

/* Toque: ícone de mostrar senha com área de 44px. */
@media (max-width: 1023.98px), (pointer: coarse) {
  .login :deep(.v-field__append-inner > .v-icon),
  .login :deep(.v-field__clearable > .v-icon) {
    box-sizing: content-box;
    margin: -10px;
    padding: 10px;
  }
}

/* Celular deitado (pouca altura): sem a faixa de boas-vindas, o formulário aparece inteiro. */
@media (max-height: 500px) and (orientation: landscape) and (max-width: 1023.98px) {
  .login__split {
    grid-template-rows: 1fr;
  }

  .login__welcome {
    display: none;
  }

  .login__panel {
    place-items: start center;
    padding: 20px max(20px, env(safe-area-inset-right, 0px)) 28px
      max(20px, env(safe-area-inset-left, 0px));
  }

  .login__brand {
    margin-bottom: 16px;
  }
}

/* Tablet em pé: formulário centralizado no espaço que sobra */
@media (min-width: 601px) and (max-width: 900px) {
  .login__panel {
    place-items: center;
  }
}
</style>
