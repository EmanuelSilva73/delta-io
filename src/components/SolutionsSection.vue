<script setup>
import SolutionCard from './solutions/SolutionCard.vue'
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

      <ul class="solutions-grid">
        <li v-for="item in solutions" :key="item.id">
          <SolutionCard :solution="item" />
        </li>
      </ul>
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
  margin: 0;
  padding: 0;
  list-style: none;
}

@media (max-width: 1080px) {
  .solutions-grid {
    grid-template-columns: 1fr;
    max-width: 640px;
    margin: 0 auto;
  }
}
</style>
