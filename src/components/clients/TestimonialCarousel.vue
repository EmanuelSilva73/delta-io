<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

// Depoimentos em carrossel: um por vez, troca automática com barra de progresso
// (mesmo padrão do slider de projetos), pausa no hover/foco e deslize no celular.
const props = defineProps({
  items: { type: Array, required: true },
})

const DURATION = 8000
const SWIPE_MIN = 50

const isPlaceholder = (text) => /^\[[^\]]*\]$/.test(String(text ?? '').trim())

// O depoimento marcado como destaque abre o carrossel.
const slides = computed(() =>
  [...props.items].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))),
)

const active = ref(0)
const cycle = ref(0)
const hovered = ref(false)
const focused = ref(false)
const reduceMotion = ref(false)

const total = computed(() => slides.value.length)
const hasSlider = computed(() => total.value > 1)
const paused = computed(() => hovered.value || focused.value)
// Com "reduzir movimento" ativo não há troca automática (a barra fica estática).
const autoplay = computed(() => hasSlider.value && !reduceMotion.value)

function goTo(index) {
  if (!total.value) return
  active.value = (index + total.value) % total.value
  cycle.value++
}

const next = () => goTo(active.value + 1)
const prev = () => goTo(active.value - 1)

// O conteúdo do CMS substitui o estático depois de carregar: recomeça do primeiro.
watch(slides, () => {
  active.value = 0
  cycle.value++
})

// Pausa só com foco via teclado (clicar numa seta não deve travar o carrossel).
function onFocusIn(event) {
  focused.value = event.target.matches?.(':focus-visible') ?? false
}

function onFocusOut(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) focused.value = false
}

let touchStart = null

function onTouchStart(event) {
  const touch = event.touches[0]
  touchStart = { x: touch.clientX, y: touch.clientY }
}

function onTouchEnd(event) {
  if (!touchStart || !hasSlider.value) return
  const touch = event.changedTouches[0]
  const dx = touch.clientX - touchStart.x
  const dy = touch.clientY - touchStart.y
  touchStart = null
  if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy)) return
  if (dx < 0) next()
  else prev()
}

let motionQuery = null
const updateMotion = () => {
  reduceMotion.value = motionQuery.matches
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  updateMotion()
  motionQuery.addEventListener('change', updateMotion)
})

onBeforeUnmount(() => {
  motionQuery?.removeEventListener('change', updateMotion)
})
</script>

<template>
  <div
    class="testimonial-carousel"
    role="region"
    aria-roledescription="carrossel"
    aria-label="Depoimentos de clientes"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @touchstart.passive="onTouchStart"
    @touchend="onTouchEnd"
  >
    <v-icon icon="mdi-format-quote-open" class="quote-mark" size="56" />

    <div class="slides">
      <figure
        v-for="(item, index) in slides"
        :key="item.id"
        class="slide"
        :class="{ 'slide--active': index === active }"
        :inert="index !== active"
        :aria-hidden="index !== active"
        aria-roledescription="slide"
        :aria-label="`${index + 1} de ${total}`"
      >
        <blockquote
          class="testimonial-quote"
          :class="{ 'is-placeholder': isPlaceholder(item.quote) }"
        >
          {{ item.quote }}
        </blockquote>
        <figcaption class="author">
          <span class="avatar">
            <img v-if="item.avatar" :src="item.avatar" :alt="item.author_name">
            <v-icon v-else icon="mdi-account-outline" size="18" />
          </span>
          <span>
            <strong
              class="author-name"
              :class="{ 'is-placeholder': isPlaceholder(item.author_name) }"
            >
              {{ item.author_name }}
            </strong>
            <span
              class="author-role"
              :class="{ 'is-placeholder': isPlaceholder(item.author_role) }"
            >
              {{ item.author_role }}
            </span>
          </span>
        </figcaption>
      </figure>
    </div>

    <div v-if="hasSlider" class="carousel-nav">
      <div class="segments" role="tablist" aria-label="Escolher depoimento">
        <button
          v-for="(item, index) in slides"
          :key="item.id"
          type="button"
          role="tab"
          class="segment"
          :class="{ 'segment--active': index === active, 'segment--done': index < active }"
          :aria-selected="index === active"
          :aria-label="`Depoimento ${index + 1} de ${total}`"
          @click="goTo(index)"
        >
          <span class="segment-track">
            <span
              v-if="index === active"
              :key="cycle"
              class="segment-progress"
              :class="{ 'segment-progress--static': !autoplay }"
              :style="
                autoplay
                  ? {
                      animationDuration: `${DURATION}ms`,
                      animationPlayState: paused ? 'paused' : 'running',
                    }
                  : null
              "
              @animationend="next"
            />
          </span>
          <span class="segment-name mono">{{ String(index + 1).padStart(2, '0') }}</span>
        </button>
      </div>

      <div class="carousel-controls">
        <button type="button" class="control" aria-label="Depoimento anterior" @click="prev">
          <v-icon icon="mdi-chevron-left" size="20" />
        </button>
        <button type="button" class="control" aria-label="Próximo depoimento" @click="next">
          <v-icon icon="mdi-chevron-right" size="20" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.testimonial-carousel {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 48px;
  border: 1px solid var(--delta-border);
  border-radius: 20px;
  background: var(--delta-card);
}

.quote-mark {
  color: var(--delta-cyan);
  margin-left: -8px;
}

/* Todos os depoimentos na mesma célula: a altura do cartão não pula na troca */
.slides {
  display: grid;
  flex: 1;
}

.slide {
  display: flex;
  grid-area: 1 / 1;
  flex-direction: column;
  margin: 0;
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 0.45s ease,
    visibility 0s linear 0.45s;
}

.slide--active {
  opacity: 1;
  visibility: visible;
  transition: opacity 0.45s ease;
}

.testimonial-quote {
  margin: 16px 0 0;
  font-size: clamp(1.25rem, 2vw, 1.6rem);
  line-height: 1.5;
  color: #f2f4f5;
}

.author {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: auto;
  padding-top: 48px;
}

.avatar {
  display: inline-flex;
  flex: 0 0 48px;
  align-items: center;
  justify-content: center;
  height: 48px;
  border-radius: 50%;
  background: #1c2226;
  color: #9aa1a6;
}

.avatar img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.author-name {
  display: block;
  font-size: 1rem;
  font-weight: 600;
}

.author-role {
  display: block;
  margin-top: 2px;
  color: #8d959a;
  font-size: 0.88rem;
}

.is-placeholder {
  color: #8d959a;
  font-style: italic;
}

.carousel-nav {
  display: flex;
  align-items: flex-end;
  gap: 24px;
  margin-top: 40px;
}

.segments {
  display: grid;
  flex: 1;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  gap: 16px;
}

.segment {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  padding: 0;
  color: inherit;
  text-align: left;
  background: none;
  border: 0;
  cursor: pointer;
}

.segment-track {
  position: relative;
  width: 100%;
  height: 3px;
  margin-bottom: 12px;
  overflow: hidden;
  border-radius: 2px;
  background: #2b3236;
}

.segment--done .segment-track {
  background: #2f6f80;
}

.segment-progress {
  position: absolute;
  inset: 0 auto 0 0;
  width: 0;
  background: var(--delta-cyan);
  animation-name: segment-fill;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}

.segment-progress--static {
  width: 100%;
  animation: none;
}

@keyframes segment-fill {
  to {
    width: 100%;
  }
}

.segment-name {
  color: #6f777c;
  font-size: 0.8rem;
  transition: color 0.2s ease;
}

.segment--active .segment-name,
.segment:hover .segment-name {
  color: #ffffff;
}

.segment:focus-visible {
  outline: 2px solid var(--delta-cyan);
  outline-offset: 6px;
}

.carousel-controls {
  display: flex;
  gap: 8px;
}

.control {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  color: #ffffff;
  background: transparent;
  border: 1px solid #3a4146;
  border-radius: 6px;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}

.control:hover,
.control:focus-visible {
  border-color: var(--delta-cyan);
  color: var(--delta-cyan);
}

@media (max-width: 600px) {
  .testimonial-carousel {
    padding: 28px;
  }

  .author {
    padding-top: 32px;
  }

  .carousel-nav {
    margin-top: 32px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .slide,
  .slide--active {
    transition: none;
  }
}
</style>
