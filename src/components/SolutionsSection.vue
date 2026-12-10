<script setup>
import { solutions, solutionsSection } from '../data/site'
</script>

<template>
  <section id="solucoes" class="section solutions dot-grid-light">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="section-title">{{ solutionsSection.title }}<span class="cursor">_</span></h2>
          <p class="section-subtitle">{{ solutionsSection.subtitle }}</p>
        </div>
      </div>

      <div class="solutions-grid">
        <article
          v-for="item in solutions"
          :key="item.id"
          class="solution"
          :class="{ 'solution--featured': item.featured }"
        >
          <div class="solution-top">
            <span class="solution-icon">
              <v-icon :icon="item.icon" size="22" />
            </span>
            <span v-if="item.badge" class="solution-badge mono">
              <v-icon icon="mdi-diamond-stone" size="14" />
              {{ item.badge }}
            </span>
          </div>

          <p class="solution-tag mono">{{ item.tag }}</p>
          <h3 class="solution-title">{{ item.title }}</h3>
          <p class="solution-audience">{{ item.audience }}</p>
          <p class="solution-text">{{ item.description }}</p>

          <ul class="check-list solution-list">
            <li v-for="highlight in item.highlights" :key="highlight">
              <v-icon icon="mdi-check" size="16" />
              {{ highlight }}
            </li>
          </ul>

          <p v-if="item.note" class="solution-note">{{ item.note }}</p>

          <a :href="item.cta.href" class="text-link solution-link">
            {{ item.cta.label }}
            <v-icon icon="mdi-arrow-right" size="18" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.solutions {
  background-color: var(--delta-light-bg);
  color: var(--delta-text);
}

.solutions-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: 24px;
}

.solution {
  display: flex;
  flex-direction: column;
  padding: 32px;
  border: 1px solid var(--delta-border-light);
  border-radius: 20px;
  background: #ffffff;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

.solution:hover {
  transform: translateY(-4px);
  border-color: #cfe6ee;
  box-shadow: 0 24px 60px rgba(15, 19, 22, 0.1);
}

.solution-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.solution-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background: #000000;
  color: var(--delta-cyan);
}

.solution-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border: 1px solid rgba(1, 185, 224, 0.45);
  border-radius: 999px;
  color: var(--delta-cyan-light);
  font-size: 0.78rem;
  font-weight: 500;
}

.solution-tag {
  margin: 28px 0 0;
  color: var(--delta-teal);
  font-size: 0.85rem;
}

.solution-title {
  margin: 8px 0 0;
  font-size: 1.45rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.solution-audience {
  margin: 8px 0 0;
  color: var(--delta-text);
  font-size: 0.95rem;
  font-weight: 600;
}

.solution-text {
  margin: 16px 0 20px;
  color: var(--delta-text-muted);
  font-size: 1rem;
  line-height: 1.65;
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

.solution-note {
  margin: 20px 0 0;
  padding: 12px 14px;
  border-left: 3px solid var(--delta-cyan);
  border-radius: 4px;
  background: var(--delta-card-2);
  color: #c3c9cd;
  font-size: 0.85rem;
  line-height: 1.5;
}

.solution-link {
  margin-top: auto;
  padding-top: 28px;
}

/* Cartão em destaque (consultoria PNTP): mesmo cartão escuro do banner */
.solution--featured {
  border-color: var(--delta-border);
  background: var(--delta-card);
  color: #ffffff;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.25);
}

.solution--featured:hover {
  border-color: rgba(1, 185, 224, 0.5);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.35);
}

.solution--featured .solution-icon {
  background: var(--delta-cyan);
  color: var(--delta-ink);
}

.solution--featured .solution-tag,
.solution--featured .solution-link {
  color: var(--delta-cyan);
}

.solution--featured .solution-audience {
  color: #ffffff;
}

.solution--featured .solution-text,
.solution--featured .check-list li {
  color: #c3c9cd;
}

.solution--featured .check-list .v-icon {
  color: var(--delta-cyan);
}

@media (max-width: 1080px) {
  .solutions-grid {
    grid-template-columns: 1fr;
    max-width: 640px;
    margin: 0 auto;
  }
}

@media (max-width: 600px) {
  .solution {
    padding: 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .solution,
  .solution:hover {
    transform: none;
    transition: none;
  }
}
</style>
