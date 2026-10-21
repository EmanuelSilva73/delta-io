<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import ProjectVisual from './projects/ProjectVisual.vue'
import { projectsSection } from '../data/site'
import { useProjetos } from '../composables/useCmsContent'

// Tempo de cada projeto no carrossel (a barra abaixo enche nesse intervalo).
const DURATION = 7000
const SWIPE_MIN = 50

const { data: items, loading } = useProjetos()

// Projetos do CMS com slug abrem /projetos/:slug; sem slug, usam o link externo.
function projectLink(project) {
  if (project.internal) return { to: project.url }
  if (/^https?:\/\//.test(project.url)) {
    return { href: project.url, target: '_blank', rel: 'noopener noreferrer' }
  }
  return { href: project.url }
}

const active = ref(0)
const cycle = ref(0)
const userPaused = ref(false)
const hovered = ref(false)
const focused = ref(false)
const reduceMotion = ref(false)

const total = computed(() => items.value.length)
const hasSlider = computed(() => total.value > 1)
const paused = computed(() => userPaused.value || hovered.value || focused.value)
// Com "reduzir movimento" ativo, não há troca automática (a barra fica estática).
const autoplay = computed(() => hasSlider.value && !reduceMotion.value)

function goTo(index) {
  if (!total.value) return
  active.value = (index + total.value) % total.value
  cycle.value++
}

const next = () => goTo(active.value + 1)
const prev = () => goTo(active.value - 1)

const segmentName = (project, index) =>
  project.category || project.client_name || `Projeto ${String(index + 1).padStart(2, '0')}`

// O conteúdo do CMS substitui o estático depois de carregar: recomeça do primeiro.
watch(items, () => {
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

// Deslizar para os lados no celular troca de projeto.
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
  <section id="projetos" class="section projects">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="section-title">{{ projectsSection.title }}<span class="cursor">_</span></h2>
          <p class="section-subtitle">{{ projectsSection.subtitle }}</p>
        </div>
        <RouterLink :to="projectsSection.link.href" class="text-link">
          {{ projectsSection.link.label }}
        </RouterLink>
      </div>

      <div
        class="projects-slider"
        role="region"
        aria-roledescription="carrossel"
        aria-label="Projetos em destaque"
        @mouseenter="hovered = true"
        @mouseleave="hovered = false"
        @focusin="onFocusIn"
        @focusout="onFocusOut"
        @touchstart.passive="onTouchStart"
        @touchend="onTouchEnd"
      >
        <div class="slides cms-content" :class="{ 'cms-content--loading': loading }">
          <article
            v-for="(project, index) in items"
            :key="project.id"
            class="project slide"
            :class="{ 'slide--active': index === active }"
            role="group"
            aria-roledescription="slide"
            :aria-label="`${index + 1} de ${total}`"
            :aria-hidden="index !== active"
            :inert="index !== active"
          >
            <ProjectVisual :project="project" />

            <div class="project-info">
              <p v-if="project.category" class="project-category">{{ project.category }}</p>
              <h3 class="project-title">{{ project.title }}</h3>
              <p v-if="project.meta" class="project-meta">{{ project.meta }}</p>
              <p v-if="project.description" class="project-text">{{ project.description }}</p>
              <ul v-if="project.highlights?.length" class="check-list">
                <li v-for="item in project.highlights" :key="item">
                  <v-icon icon="mdi-check" size="16" />
                  {{ item }}
                </li>
              </ul>
              <component
                :is="project.internal ? RouterLink : 'a'"
                v-if="project.url"
                v-bind="projectLink(project)"
                class="text-link project-link"
              >
                {{ projectsSection.project_link_label }}
              </component>
            </div>
          </article>
        </div>

        <div v-if="hasSlider" class="slider-nav">
          <div class="segments" role="tablist" aria-label="Escolher projeto">
            <button
              v-for="(project, index) in items"
              :key="project.id"
              type="button"
              role="tab"
              class="segment"
              :class="{ 'segment--active': index === active, 'segment--done': index < active }"
              :aria-selected="index === active"
              :aria-label="`Projeto ${index + 1} de ${total}: ${project.title}`"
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
              <span class="segment-name mono">
                {{ String(index + 1).padStart(2, '0') }} · {{ segmentName(project, index) }}
              </span>
              <span class="segment-title">{{ project.title }}</span>
            </button>
          </div>

          <div class="slider-controls">
            <button type="button" class="control" aria-label="Projeto anterior" @click="prev">
              <v-icon icon="mdi-chevron-left" size="20" />
            </button>
            <button
              v-if="autoplay"
              type="button"
              class="control"
              :aria-label="userPaused ? 'Continuar' : 'Pausar'"
              @click="userPaused = !userPaused"
            >
              <v-icon :icon="userPaused ? 'mdi-play' : 'mdi-pause'" size="18" />
            </button>
            <button type="button" class="control" aria-label="Próximo projeto" @click="next">
              <v-icon icon="mdi-chevron-right" size="20" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  background: #ffffff;
  color: var(--delta-text);
}

.project {
  display: grid;
  grid-template-columns: 11fr 9fr;
  align-items: center;
  gap: 64px;
}

.project-category {
  margin: 0;
  color: var(--delta-teal);
  font-size: 0.9rem;
  font-weight: 600;
}

.project-title {
  margin: 10px 0 0;
  font-size: clamp(1.6rem, 2.6vw, 2.1rem);
  font-weight: 600;
  letter-spacing: -0.02em;
}

.project-meta {
  margin: 10px 0 0;
  color: #7a8287;
  font-size: 0.95rem;
}

.project-text {
  margin: 22px 0 18px;
  color: var(--delta-text-muted);
  font-size: 1.05rem;
  line-height: 1.7;
}

.project-link {
  margin-top: 24px;
}

/* Carrossel: os projetos ficam empilhados na mesma célula (altura estável) */
.slides {
  display: grid;
}

.slide {
  grid-area: 1 / 1;
  opacity: 0;
  visibility: hidden;
  transform: translateX(24px);
  transition:
    opacity 0.45s ease,
    transform 0.45s ease,
    visibility 0s linear 0.45s;
}

.slide--active {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition-delay: 0s;
}

.slider-nav {
  display: flex;
  align-items: flex-end;
  gap: 24px;
  margin-top: 64px;
}

.segments {
  display: grid;
  flex: 1;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  gap: 24px;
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
  margin-bottom: 16px;
  overflow: hidden;
  border-radius: 2px;
  background: var(--delta-border-light);
}

.segment--done .segment-track {
  background: #9fdcea;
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
  color: #7a8287;
  font-size: 0.85rem;
  transition: color 0.2s ease;
}

.segment-title {
  max-width: 100%;
  margin-top: 4px;
  overflow: hidden;
  color: #9aa1a6;
  font-size: 0.85rem;
  white-space: nowrap;
  text-overflow: ellipsis;
  transition: color 0.2s ease;
}

.segment--active .segment-name,
.segment:hover .segment-name {
  color: var(--delta-text);
}

.segment--active .segment-title {
  color: var(--delta-text-muted);
}

.segment:focus-visible {
  outline: 2px solid var(--delta-cyan);
  outline-offset: 6px;
}

.slider-controls {
  display: flex;
  gap: 8px;
}

.control {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  color: var(--delta-text);
  background: #ffffff;
  border: 1px solid #cfd8dc;
  border-radius: 6px;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}

.control:hover,
.control:focus-visible {
  border-color: var(--delta-teal);
  color: var(--delta-teal);
}

@media (max-width: 960px) {
  .project {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .slider-nav {
    flex-direction: column;
    align-items: stretch;
    margin-top: 48px;
  }

  .slider-controls {
    justify-content: flex-end;
  }
}

@media (max-width: 600px) {
  .segments {
    gap: 12px;
  }

  .segment-title {
    display: none;
  }

  .segment-name {
    font-size: 0.78rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .slide {
    transform: none;
    transition: none;
  }
}
</style>
