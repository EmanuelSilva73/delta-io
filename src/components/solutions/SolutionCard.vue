<script setup>
import { RouterLink } from 'vue-router'
import { solutionsSection } from '../../data/site'

// Cartão de uma solução: o cartão inteiro é o link para /solucoes/<slug>.
// `compact`: versão sem a lista de destaques (usada em "Outras soluções").
defineProps({
  solution: { type: Object, required: true },
  compact: { type: Boolean, default: false },
})
</script>

<template>
  <RouterLink
    :to="`/solucoes/${solution.slug}`"
    class="solution"
    :class="{ 'solution--featured': solution.featured, 'solution--compact': compact }"
    :aria-label="`${solution.title}: ${solutionsSection.card_link_label}`"
  >
    <div class="solution-head">
      <span class="solution-icon">
        <v-icon :icon="solution.icon" size="24" />
      </span>
      <div class="solution-head-text">
        <span class="solution-tag mono">{{ solution.tag }}</span>
        <span class="solution-audience">{{ solution.audience }}</span>
      </div>
    </div>

    <h3 class="solution-title">{{ solution.title }}</h3>
    <span v-if="solution.badge" class="solution-badge mono">
      <v-icon icon="mdi-diamond-stone" size="14" />
      {{ solution.badge }}
    </span>

    <p class="solution-text">{{ solution.description }}</p>

    <ul v-if="!compact" class="check-list solution-list">
      <li v-for="highlight in solution.highlights" :key="highlight">
        <v-icon icon="mdi-check" size="16" />
        {{ highlight }}
      </li>
    </ul>

    <span class="solution-link">
      {{ solutionsSection.card_link_label }}
      <span class="solution-arrow" aria-hidden="true">
        <v-icon icon="mdi-arrow-right" size="18" />
      </span>
    </span>
  </RouterLink>
</template>

<style scoped>
.solution {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 32px;
  border: 1px solid var(--delta-border-light);
  border-radius: 20px;
  background: #ffffff;
  color: var(--delta-text);
  text-decoration: none;
  box-shadow:
    0 1px 2px rgba(15, 19, 22, 0.04),
    0 12px 32px rgba(15, 19, 22, 0.08);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

/* Faixa ciano no topo: aparece ao passar o mouse */
.solution::before {
  content: '';
  position: absolute;
  inset: 0 24px auto;
  height: 3px;
  border-radius: 0 0 3px 3px;
  background: var(--delta-cyan);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.solution:hover,
.solution:focus-visible {
  transform: translateY(-6px);
  border-color: rgba(1, 185, 224, 0.45);
  box-shadow:
    0 2px 4px rgba(15, 19, 22, 0.05),
    0 28px 64px rgba(15, 19, 22, 0.16);
}

.solution:hover::before,
.solution:focus-visible::before {
  transform: scaleX(1);
}

.solution:focus-visible {
  outline: 2px solid var(--delta-cyan);
  outline-offset: 4px;
}

.solution-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.solution-icon {
  display: inline-flex;
  flex: 0 0 52px;
  align-items: center;
  justify-content: center;
  height: 52px;
  border-radius: 10px;
  background: #000000;
  color: var(--delta-cyan);
}

.solution-head-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.solution-tag {
  color: var(--delta-teal);
  font-size: 0.8rem;
}

.solution-audience {
  color: var(--delta-text-muted);
  font-size: 0.88rem;
  font-weight: 500;
}

.solution-title {
  margin: 24px 0 0;
  font-size: clamp(1.4rem, 2vw, 1.6rem);
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.solution-badge {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
  padding: 5px 12px;
  border: 1px solid rgba(1, 185, 224, 0.45);
  border-radius: 999px;
  color: var(--delta-cyan-light);
  font-size: 0.78rem;
}

.solution-text {
  margin: 14px 0 0;
  color: var(--delta-text-muted);
  font-size: 1rem;
  line-height: 1.65;
}

.solution-list {
  margin-top: 18px;
}

.solution-list li {
  align-items: flex-start;
  padding: 5px 0;
  font-size: 0.95rem;
  line-height: 1.45;
}

.solution-list .v-icon {
  margin-top: 2px;
}

.solution-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 28px;
  color: var(--delta-teal);
  font-size: 0.98rem;
  font-weight: 600;
}

.solution-arrow {
  display: inline-flex;
  flex: 0 0 40px;
  align-items: center;
  justify-content: center;
  height: 40px;
  border: 1px solid var(--delta-border-light);
  border-radius: 50%;
  transition:
    background 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease;
}

.solution:hover .solution-arrow,
.solution:focus-visible .solution-arrow {
  border-color: var(--delta-cyan);
  background: var(--delta-cyan);
  color: var(--delta-ink);
  transform: translateX(4px);
}

/* Cartão em destaque (consultoria PNTP): mesmo cartão escuro do banner */
.solution--featured {
  border-color: var(--delta-border);
  background: var(--delta-card);
  color: #ffffff;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.28);
}

.solution--featured:hover,
.solution--featured:focus-visible {
  border-color: rgba(1, 185, 224, 0.6);
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.38);
}

.solution--featured .solution-icon {
  background: var(--delta-cyan);
  color: var(--delta-ink);
}

.solution--featured .solution-tag,
.solution--featured .solution-link {
  color: var(--delta-cyan);
}

.solution--featured .solution-audience,
.solution--featured .solution-text,
.solution--featured .check-list li {
  color: #c3c9cd;
}

.solution--featured .check-list .v-icon {
  color: var(--delta-cyan);
}

.solution--featured .solution-arrow {
  border-color: #2c3337;
}

.solution--compact {
  padding: 28px;
}

@media (max-width: 600px) {
  .solution {
    padding: 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .solution,
  .solution:hover,
  .solution:focus-visible,
  .solution .solution-arrow {
    transform: none;
    transition: none;
  }
}
</style>
