<script setup>
// Lado visual do projeto: imagem do CMS, mockup ilustrativo (site.js) ou placeholder.
defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <div
    class="project-visual"
    :class="{ 'project-visual--image': project.image }"
    aria-hidden="true"
  >
    <!-- Imagem do projeto (CMS) -->
    <img v-if="project.image" :src="project.image" alt="" class="project-image" />

    <!-- Mock: painel administrativo -->
    <div v-else-if="project.type === 'dashboard'" class="mock-window">
      <div class="mock-topbar">
        <span class="mock-url mono">
          <v-icon icon="mdi-lock-outline" size="12" />
          {{ project.mock.address }}
        </span>
      </div>
      <div class="mock-dashboard">
        <aside class="mock-sidebar">
          <span class="mock-square" />
          <span class="mock-line mock-line--cyan" />
          <span class="mock-line" />
          <span class="mock-line" />
          <span class="mock-line mock-line--short" />
          <span class="mock-line" />
        </aside>
        <div class="mock-main">
          <div class="mock-stats">
            <div v-for="n in 3" :key="n" class="mock-stat">
              <span class="mock-line mock-line--tiny" />
              <span class="mock-value" :class="{ 'mock-value--cyan': n === 1 }" />
            </div>
          </div>
          <div class="mock-chart">
            <span
              v-for="(h, i) in project.mock.bars"
              :key="i"
              class="mock-bar"
              :class="{ 'mock-bar--cyan': i === project.mock.bars.length - 1 }"
              :style="{ height: `${h}px` }"
            />
          </div>
          <span class="mock-line mock-line--full" />
          <span class="mock-line mock-line--full mock-line--90" />
          <span class="mock-line mock-line--full mock-line--95" />
        </div>
      </div>
    </div>

    <!-- Mock: pipeline de automação -->
    <div v-else-if="project.type === 'pipeline'" class="mock-pipeline">
      <div class="pipeline-steps">
        <template v-for="(step, i) in project.mock.steps" :key="step.label">
          <span class="pipeline-step" :class="{ 'pipeline-step--active': step.active }">
            <v-icon :icon="step.icon" size="16" />
            {{ step.label }}
          </span>
          <v-icon
            v-if="i < project.mock.steps.length - 1"
            icon="mdi-arrow-right"
            size="14"
            class="pipeline-arrow"
          />
        </template>
      </div>
      <div class="pipeline-log mono">
        <p v-for="line in project.mock.log" :key="line.time">
          <v-icon icon="mdi-check" size="14" class="log-check" />
          <span class="log-time">{{ line.time }}</span>
          <span :class="{ 'log-highlight': line.highlight }">{{ line.text }}</span>
        </p>
      </div>
    </div>

    <!-- Projeto do CMS sem imagem: logo do cliente ou o símbolo da marca -->
    <div v-else class="project-placeholder dot-grid">
      <img
        v-if="project.client_logo"
        :src="project.client_logo"
        alt=""
        class="project-placeholder-logo"
      />
      <span v-else class="placeholder-icon mono">&gt;_</span>
    </div>
  </div>
</template>

<style scoped>
.project-visual {
  padding: 36px;
  border-radius: 24px;
  background: #000000;
}

.project-visual--image {
  overflow: hidden;
  padding: 0;
}

.project-image {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.project-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 16 / 10;
  border: 1px solid var(--delta-border);
  border-radius: 10px;
}

.placeholder-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid #2c3337;
  border-radius: 4px;
  background: #000000;
  color: var(--delta-cyan);
  font-weight: 500;
}

.project-placeholder-logo {
  max-width: 50%;
  max-height: 40%;
  object-fit: contain;
}

/* ---------- Mock do painel ---------- */
.mock-window {
  border: 1px solid var(--delta-border);
  border-radius: 10px;
  background: var(--delta-card);
  overflow: hidden;
}

.mock-topbar {
  padding: 12px 14px;
  border-bottom: 1px solid var(--delta-border);
}

.mock-url {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 4px;
  background: #000000;
  color: #8d959a;
  font-size: 0.72rem;
}

.mock-dashboard {
  display: grid;
  grid-template-columns: 1fr 3.3fr;
}

.mock-sidebar {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 14px;
  border-right: 1px solid var(--delta-border);
}

.mock-square {
  width: 22px;
  height: 22px;
  margin-bottom: 10px;
  border-radius: 4px;
  background: var(--delta-cyan);
}

.mock-line {
  display: block;
  height: 6px;
  width: 70%;
  border-radius: 3px;
  background: #2a3034;
}

.mock-line--cyan {
  width: 90%;
  background: var(--delta-cyan);
}

.mock-line--short {
  width: 55%;
}

.mock-line--tiny {
  width: 45%;
  height: 4px;
}

.mock-line--full {
  width: 100%;
  margin-top: 10px;
  height: 5px;
}

.mock-line--90 {
  width: 90%;
}

.mock-line--95 {
  width: 96%;
}

.mock-main {
  padding: 14px;
}

.mock-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.mock-stat {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border: 1px solid var(--delta-border);
  border-radius: 6px;
  background: #000000;
}

.mock-value {
  display: block;
  height: 9px;
  width: 80%;
  border-radius: 2px;
  background: #e6eaed;
}

.mock-value--cyan {
  background: var(--delta-cyan);
}

.mock-chart {
  display: flex;
  align-items: flex-end;
  gap: 7px;
  height: 104px;
  margin: 10px 0 8px;
  padding: 12px;
  border: 1px solid var(--delta-border);
  border-radius: 6px;
  background: #000000;
}

.mock-bar {
  flex: 1;
  border-radius: 2px;
  background: #2a3034;
}

.mock-bar--cyan {
  background: var(--delta-cyan);
}

/* ---------- Mock do pipeline ---------- */
.pipeline-steps {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pipeline-step {
  display: inline-flex;
  flex: 1;
  align-items: center;
  gap: 8px;
  padding: 12px 14px;
  border: 1px solid var(--delta-border);
  border-radius: 6px;
  background: var(--delta-card);
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 600;
}

.pipeline-step .v-icon {
  color: var(--delta-cyan);
}

.pipeline-step--active {
  border-color: var(--delta-cyan);
  box-shadow:
    0 0 0 1px rgba(1, 185, 224, 0.25),
    0 0 24px rgba(1, 185, 224, 0.12);
}

.pipeline-arrow {
  color: #5d656a;
}

.pipeline-log {
  margin-top: 18px;
  padding: 14px 18px;
  border: 1px solid var(--delta-border);
  border-radius: 6px;
  background: var(--delta-card);
  font-size: 0.82rem;
}

.pipeline-log p {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 6px 0;
  color: #b9c0c4;
}

.log-check {
  color: var(--delta-cyan);
}

.log-time {
  color: #6f777c;
}

.log-highlight {
  color: #ffffff;
}

@media (max-width: 600px) {
  .project-visual {
    padding: 18px;
    border-radius: 18px;
  }

  .pipeline-steps {
    gap: 6px;
  }

  .pipeline-step {
    padding: 10px 8px;
    font-size: 0.75rem;
    gap: 4px;
  }

  .pipeline-step .v-icon {
    display: none;
  }

  .pipeline-log {
    font-size: 0.72rem;
    padding: 10px 12px;
  }
}
</style>
