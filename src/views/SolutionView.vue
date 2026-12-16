<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import SolutionCard from '../components/solutions/SolutionCard.vue'
import { findSolution, solutions, solutionsSection } from '../data/site'
import './listing.css'

// Página de detalhamento de uma solução (/solucoes/<slug>). Conteúdo em site.js (solutions).
const props = defineProps({
  slug: { type: String, required: true },
})

const solution = computed(() => findSolution(props.slug))
const detail = computed(() => solution.value?.detail ?? {})
const others = computed(() => solutions.filter((item) => item.slug !== props.slug))
const contactLink = { path: '/', hash: '#contato' }

watchEffect(() => {
  if (!solution.value) return
  document.title = `${solution.value.title} | Delta.io`
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', detail.value.seo_description || solution.value.description)
})
</script>

<template>
  <div v-if="solution" class="solution-page">
    <header class="page-header dot-grid">
      <div class="container header-grid">
        <div>
          <nav class="breadcrumb mono" aria-label="Você está em">
            <RouterLink to="/">Início</RouterLink>
            <span class="breadcrumb-sep" aria-hidden="true">/</span>
            <RouterLink :to="{ path: '/', hash: '#solucoes' }">Soluções</RouterLink>
            <span class="breadcrumb-sep" aria-hidden="true">/</span>
            <span aria-current="page">{{ solution.title }}</span>
          </nav>

          <p class="header-tag mono">
            <v-icon :icon="solution.icon" size="16" />
            {{ solution.tag }} · {{ solution.audience }}
          </p>
          <h1 class="page-title">{{ solution.title }}<span class="cursor">_</span></h1>
          <p class="page-subtitle">{{ detail.intro }}</p>

          <div class="btn-row header-actions">
            <v-btn :to="contactLink" class="btn btn--primary" variant="flat">
              {{ detail.cta_label || solutionsSection.contact_label }}
            </v-btn>
            <v-btn href="#entregas" class="btn btn--outline" variant="outlined">
              O que está incluído
            </v-btn>
          </div>
        </div>

        <aside v-if="detail.audiences?.length" class="audience-card">
          <p class="audience-title mono">&gt; para quem é</p>
          <ul>
            <li v-for="item in detail.audiences" :key="item">
              <v-icon icon="mdi-check" size="16" />
              {{ item }}
            </li>
          </ul>
        </aside>
      </div>
    </header>

    <!-- PNTP: níveis de certificação -->
    <section v-if="detail.program" class="block program">
      <div class="container program-grid">
        <div>
          <h2 class="block-title">{{ detail.program.title }}<span class="cursor">_</span></h2>
          <p class="block-text">{{ detail.program.text }}</p>
        </div>

        <div>
          <ol class="levels">
            <li
              v-for="level in detail.program.levels"
              :key="level.name"
              class="level"
              :class="{ 'level--top': level.top }"
            >
              <v-icon :icon="level.top ? 'mdi-diamond-stone' : 'mdi-medal-outline'" size="22" />
              <span class="level-name">Selo {{ level.name }}</span>
              <span class="level-range mono">{{ level.range }}</span>
            </li>
          </ol>
          <p class="program-note">{{ detail.program.note }}</p>
        </div>
      </div>
    </section>

    <section id="entregas" class="block deliverables">
      <div class="container">
        <h2 class="block-title">O que entregamos<span class="cursor">_</span></h2>
        <ul class="deliverable-grid">
          <li v-for="item in detail.deliverables" :key="item.title" class="deliverable">
            <span class="deliverable-icon"><v-icon :icon="item.icon" size="20" /></span>
            <h3 class="deliverable-title">{{ item.title }}</h3>
            <p class="deliverable-text">{{ item.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section v-if="detail.steps?.length" class="block steps-block dot-grid">
      <div class="container">
        <h2 class="block-title">Como trabalhamos<span class="cursor">_</span></h2>
        <ol class="steps">
          <li v-for="(step, i) in detail.steps" :key="step.title" class="step">
            <span class="step-number mono">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-text">{{ step.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section v-if="detail.faq?.length" class="block faq-block">
      <div class="container faq-grid">
        <h2 class="block-title">Perguntas frequentes<span class="cursor">_</span></h2>
        <div class="faq">
          <details v-for="item in detail.faq" :key="item.q" class="faq-item">
            <summary>
              {{ item.q }}
              <v-icon icon="mdi-plus" size="20" class="faq-icon" />
            </summary>
            <p>{{ item.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <section class="cta-band dot-grid">
      <div class="container cta-inner">
        <h2 class="cta-title">{{ detail.cta_title }}<span class="cursor">_</span></h2>
        <v-btn :to="contactLink" class="btn btn--primary" variant="flat">
          {{ detail.cta_label || solutionsSection.contact_label }}
        </v-btn>
      </div>
    </section>

    <section class="block others">
      <div class="container">
        <h2 class="block-title">{{ solutionsSection.others_title }}<span class="cursor">_</span></h2>
        <ul class="others-grid">
          <li v-for="item in others" :key="item.id">
            <SolutionCard :solution="item" compact />
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.solution-page {
  background: var(--delta-light-bg);
  color: var(--delta-text);
}

/* Cabeçalho */
.header-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  align-items: end;
  gap: 48px;
}

.header-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 16px;
  color: var(--delta-cyan);
  font-size: 0.85rem;
}

.page-header .page-title {
  max-width: 14em;
  font-size: clamp(2.2rem, 4.6vw, 3.6rem);
  text-wrap: balance;
}

.page-header .page-subtitle {
  max-width: 680px;
}

.header-actions {
  margin-top: 36px;
}

.audience-card {
  padding: 24px;
  border: 1px solid var(--delta-border);
  border-radius: 20px;
  background: var(--delta-card);
}

.audience-title {
  margin: 0 0 14px;
  color: var(--delta-cyan);
  font-size: 0.82rem;
}

.audience-card ul {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.audience-card li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #e6eaed;
  font-size: 0.95rem;
  line-height: 1.4;
}

.audience-card .v-icon {
  margin-top: 2px;
  color: var(--delta-cyan);
}

/* Blocos */
.block {
  padding: 96px 0;
}

.block-title {
  margin: 0;
  font-size: clamp(1.8rem, 3.4vw, 2.6rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.block-text {
  margin: 20px 0 0;
  color: var(--delta-text-muted);
  font-size: 1.05rem;
  line-height: 1.75;
}

/* PNTP */
.program {
  background: #ffffff;
}

.program-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 64px;
}

.levels {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.level {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 14px;
  padding: 18px 22px;
  border: 1px solid var(--delta-border-light);
  border-radius: 14px;
  background: var(--delta-light-bg);
}

.level .v-icon {
  color: var(--delta-teal);
}

.level-name {
  font-weight: 600;
}

.level-range {
  color: var(--delta-text-muted);
  font-size: 0.9rem;
  white-space: nowrap;
}

.level--top {
  border-color: var(--delta-border);
  background: var(--delta-card);
  color: #ffffff;
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.22);
}

.level--top .v-icon,
.level--top .level-range {
  color: var(--delta-cyan);
}

.program-note {
  margin: 16px 0 0;
  padding-left: 16px;
  border-left: 3px solid var(--delta-cyan);
  color: var(--delta-text-muted);
  font-size: 0.95rem;
  line-height: 1.6;
}

/* Entregas */
.deliverable-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}

.deliverable {
  padding: 28px;
  border: 1px solid var(--delta-border-light);
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(15, 19, 22, 0.05);
}

.deliverable-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 8px;
  background: #000000;
  color: var(--delta-cyan);
}

.deliverable-title {
  margin: 18px 0 0;
  font-size: 1.12rem;
  font-weight: 600;
}

.deliverable-text {
  margin: 8px 0 0;
  color: var(--delta-text-muted);
  font-size: 0.95rem;
  line-height: 1.6;
}

/* Etapas */
.steps-block {
  color: #ffffff;
}

.steps {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 20px;
  margin: 48px 0 0;
  padding: 0;
  list-style: none;
  counter-reset: none;
}

.step {
  padding-top: 20px;
  border-top: 2px solid #22282c;
}

.step:first-child {
  border-top-color: var(--delta-cyan);
}

.step-number {
  color: var(--delta-cyan);
  font-size: 0.85rem;
}

.step-title {
  margin: 10px 0 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.step-text {
  margin: 8px 0 0;
  color: #b9c0c4;
  font-size: 0.92rem;
  line-height: 1.6;
}

/* FAQ */
.faq-block {
  background: #ffffff;
}

.faq-grid {
  display: grid;
  grid-template-columns: 4fr 8fr;
  gap: 48px;
}

.faq {
  display: grid;
  gap: 12px;
}

.faq-item {
  border: 1px solid var(--delta-border-light);
  border-radius: 14px;
  background: #ffffff;
}

.faq-item summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 22px;
  font-weight: 600;
  line-height: 1.4;
  list-style: none;
  cursor: pointer;
}

.faq-item summary::-webkit-details-marker {
  display: none;
}

.faq-item summary:focus-visible {
  outline: 2px solid var(--delta-cyan);
  outline-offset: 2px;
  border-radius: 14px;
}

.faq-icon {
  flex: none;
  color: var(--delta-teal);
  transition: transform 0.2s ease;
}

.faq-item[open] .faq-icon {
  transform: rotate(45deg);
}

.faq-item p {
  margin: 0;
  padding: 0 22px 20px;
  color: var(--delta-text-muted);
  line-height: 1.7;
}

/* Chamada final */
.cta-band {
  padding: 72px 0;
  color: #ffffff;
}

.cta-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.cta-title {
  margin: 0;
  max-width: 18em;
  font-size: clamp(1.6rem, 3vw, 2.3rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

/* Outras soluções */
.others-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}

@media (max-width: 1080px) {
  .steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 32px;
  }
}

@media (max-width: 960px) {
  .header-grid,
  .program-grid,
  .faq-grid {
    grid-template-columns: 1fr;
  }

  .header-grid {
    gap: 36px;
  }

  .program-grid,
  .faq-grid {
    gap: 32px;
  }

  .deliverable-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .block {
    padding: 72px 0;
  }
}

@media (max-width: 600px) {
  .deliverable-grid,
  .steps,
  .others-grid {
    grid-template-columns: 1fr;
  }

  .deliverable {
    padding: 22px;
  }

  .level {
    padding: 16px;
  }

  .cta-band .v-btn {
    width: 100%;
  }
}
</style>
