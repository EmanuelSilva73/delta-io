<script setup>
import { about, services } from '../data/site'
import CajuinaCard from './CajuinaCard.vue'
</script>

<template>
  <section id="sobre" class="section about">
    <div class="container">
      <div class="about-grid">
        <h2 class="section-title about-title"><template v-for="(line, i) in about.title_lines" :key="i"><br v-if="i > 0">{{ line }}</template><span class="cursor">_</span></h2>
        <CajuinaCard class="about-mascot" />

        <div class="about-text">
          <p
            v-for="(paragraph, i) in about.paragraphs"
            :key="i"
            :class="i === 0 ? 'about-lead' : 'about-paragraph'"
          >
            <template v-for="(part, j) in paragraph" :key="j">
              <strong v-if="part.strong">{{ part.text }}</strong>
              <template v-else>{{ part.text }}</template>
            </template>
          </p>
          <p class="about-tagline">{{ about.tagline }}</p>

          <hr class="about-divider">

          <div class="features">
            <div v-for="service in services" :key="service.id" class="feature">
              <span class="feature-icon">
                <v-icon :icon="service.icon" size="18" />
              </span>
              <div>
                <h3 class="feature-title">{{ service.title }}</h3>
                <p class="feature-text">{{ service.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background: #ffffff;
  color: var(--delta-text);
}

.about-grid {
  display: grid;
  grid-template-areas:
    'title text'
    'mascot text';
  grid-template-columns: 5fr 7fr;
  grid-template-rows: auto 1fr;
  column-gap: 64px;
  row-gap: 40px;
}

.about-title {
  grid-area: title;
}

.about-text {
  grid-area: text;
}

.about-mascot {
  grid-area: mascot;
  align-self: start;
  max-width: 420px;
}

.about-lead {
  margin: 0;
  font-size: clamp(1.25rem, 2vw, 1.6rem);
  font-weight: 400;
  line-height: 1.5;
}

.about-lead strong {
  font-weight: 700;
}

.about-paragraph {
  margin: 24px 0 0;
  color: var(--delta-text-muted);
  font-size: 1.05rem;
  line-height: 1.75;
}

.about-paragraph strong {
  color: var(--delta-text);
  font-weight: 600;
}

.about-tagline {
  margin: 36px 0 0;
  padding-left: 20px;
  border-left: 3px solid var(--delta-cyan);
  color: var(--delta-text);
  font-size: clamp(1.1rem, 1.6vw, 1.3rem);
  font-weight: 700;
  line-height: 1.45;
  letter-spacing: -0.01em;
}

.about-divider {
  margin: 48px 0 40px;
  border: 0;
  border-top: 1px solid var(--delta-border-light);
}

.features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
}

.feature {
  display: flex;
  gap: 16px;
}

.feature-icon {
  display: inline-flex;
  flex: 0 0 44px;
  align-items: center;
  justify-content: center;
  height: 44px;
  border-radius: 6px;
  background: #000000;
  color: var(--delta-cyan);
}

.feature-title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.feature-text {
  margin: 8px 0 0;
  color: var(--delta-text-muted);
  font-size: 0.95rem;
  line-height: 1.6;
}

@media (max-width: 960px) {
  .about-grid {
    grid-template-areas:
      'title'
      'text'
      'mascot';
    grid-template-columns: 1fr;
    grid-template-rows: none;
    row-gap: 32px;
  }

  .features {
    grid-template-columns: 1fr;
  }

  .about-mascot {
    justify-self: center;
    width: 100%;
  }
}
</style>
