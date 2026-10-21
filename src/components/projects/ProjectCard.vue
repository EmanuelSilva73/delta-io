<script setup>
import { RouterLink } from 'vue-router'
import ProjectVisual from './ProjectVisual.vue'

const props = defineProps({
  project: { type: Object, required: true },
  linkLabel: { type: String, default: 'Ver projeto' },
})

// Projetos com slug abrem /projetos/:slug; os demais usam o link externo.
function link() {
  const { project } = props
  if (project.internal) return { to: project.url }
  if (/^https?:\/\//.test(project.url ?? '')) {
    return { href: project.url, target: '_blank', rel: 'noopener noreferrer' }
  }
  return { href: project.url }
}
</script>

<template>
  <article class="project-card">
    <component
      :is="project.internal ? RouterLink : project.url ? 'a' : 'div'"
      v-bind="project.url ? link() : {}"
      class="card-link"
    >
      <ProjectVisual :project="project" class="card-visual" />
      <div class="card-body">
        <p v-if="project.category" class="card-category">{{ project.category }}</p>
        <h3 class="card-title">{{ project.title }}</h3>
        <p v-if="project.meta" class="card-meta">{{ project.meta }}</p>
        <p v-if="project.description" class="card-text">{{ project.description }}</p>
        <span v-if="project.url" class="text-link card-more">
          {{ linkLabel }}
          <v-icon icon="mdi-arrow-right" size="18" />
        </span>
      </div>
    </component>
  </article>
</template>

<style scoped>
.card-link {
  display: block;
  color: inherit;
  text-decoration: none;
}

.card-visual {
  padding: 28px;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.card-link:hover .card-visual {
  transform: translateY(-4px);
  box-shadow: 0 18px 40px rgba(15, 19, 22, 0.18);
}

.card-body {
  padding-top: 26px;
}

.card-category {
  margin: 0;
  color: var(--delta-teal);
  font-size: 0.88rem;
  font-weight: 600;
}

.card-title {
  margin: 8px 0 0;
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.02em;
  transition: color 0.2s ease;
}

.card-link:hover .card-title {
  color: var(--delta-teal);
}

.card-meta {
  margin: 8px 0 0;
  color: #7a8287;
  font-size: 0.92rem;
}

.card-text {
  display: -webkit-box;
  margin: 14px 0 0;
  overflow: hidden;
  color: var(--delta-text-muted);
  font-size: 0.98rem;
  line-height: 1.7;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
}

.card-more {
  margin-top: 18px;
}

.card-link:hover .card-more {
  gap: 10px;
}

@media (max-width: 600px) {
  .card-visual {
    padding: 18px;
  }
}
</style>
