<script setup>
import { computed, ref, shallowRef, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import RichContent from '../components/RichContent.vue'
import ProjectVisual from '../components/projects/ProjectVisual.vue'
import ProjectGrid from '../components/projects/ProjectGrid.vue'
import { cmsEnabled, fetchProjetoBySlug } from '../services/content'
import { mapProjeto, mapProjetos } from '../services/cmsMappers'
import { findStaticProject, staticProjects } from '../services/staticProjects'
import { loadProjetos } from '../composables/useCmsContent'

const OTHERS_LIMIT = 2

// Os três blocos do detalhamento, nesta ordem.
const STEPS = [
  {
    field: 'dor_cliente',
    title: 'A Dor do Cliente',
    icon: 'mdi-alert-circle-outline',
    placeholder: '[Dor do cliente a confirmar]',
  },
  {
    field: 'proposta',
    title: 'Nossa Proposta',
    icon: 'mdi-lightbulb-on-outline',
    placeholder: '[Nossa proposta a confirmar]',
  },
  {
    field: 'solucao_entregue',
    title: 'A Solução Entregue',
    icon: 'mdi-check-decagram-outline',
    placeholder: '[Solução entregue a confirmar]',
  },
]

// Texto entre colchetes é um placeholder (convenção do site): exibido em itálico e apagado.
const isPlaceholder = (text) => /^\[[^\]]*\]$/.test(text.trim())

const route = useRoute()
const loading = ref(true)
const project = shallowRef(null)
// Lista usada em "Outros projetos" (a mesma fonte do projeto).
const list = shallowRef([])

async function load(slug) {
  loading.value = true
  project.value = null

  let cmsItems = []
  if (cmsEnabled) {
    const [single, all] = await Promise.allSettled([fetchProjetoBySlug(slug), loadProjetos()])
    if (single.status === 'rejected') {
      console.warn('[cms] não foi possível carregar o projeto:', single.reason)
    }
    if (all.status === 'fulfilled' && Array.isArray(all.value)) cmsItems = all.value
    if (single.status === 'fulfilled' && single.value) project.value = mapProjeto(single.value)
  }

  if (cmsItems.length > 0) {
    list.value = mapProjetos(cmsItems)
  } else {
    // Sem projetos no CMS (ou CMS indisponível): vale o conteúdo de site.js.
    list.value = staticProjects
    if (!project.value) project.value = findStaticProject(slug)
  }

  loading.value = false
  document.title = project.value
    ? `${project.value.title} | Delta.io`
    : 'Projeto não encontrado | Delta.io'
}

watch(
  () => route.params.slug,
  (slug) => {
    if (slug) load(String(slug))
  },
  { immediate: true },
)

// Sem nenhum dos três campos preenchido, o bloco não aparece; os que faltarem
// mostram o placeholder.
const steps = computed(() => {
  const current = project.value
  if (!current) return []
  const values = STEPS.map((step) => (current[step.field] ?? '').trim())
  if (values.every((value) => !value)) return []
  return STEPS.map((step, index) => {
    const text = values[index] || step.placeholder
    return { ...step, text, placeholder: isPlaceholder(text) }
  })
})

const externalLink = computed(() => project.value?.external_link || null)

const others = computed(() => {
  const current = project.value?.slug ?? String(route.params.slug ?? '')
  return list.value.filter((item) => item.slug !== current).slice(0, OTHERS_LIMIT)
})
</script>

<template>
  <div class="project-page">
    <header class="detail-header dot-grid">
      <div class="container">
        <nav class="breadcrumb mono" aria-label="Você está em">
          <RouterLink to="/">Início</RouterLink>
          <span class="breadcrumb-sep" aria-hidden="true">/</span>
          <RouterLink to="/projetos">Projetos</RouterLink>
          <template v-if="project">
            <span class="breadcrumb-sep" aria-hidden="true">/</span>
            <span aria-current="page">{{ project.title }}</span>
          </template>
        </nav>

        <div v-if="loading" class="detail-skeleton" aria-busy="true">
          <span class="skeleton skeleton--title" />
          <span class="skeleton skeleton--line" />
          <span class="skeleton skeleton--line skeleton--short" />
        </div>

        <div v-else-if="project" class="detail-hero">
          <div class="detail-intro">
            <p v-if="project.category" class="detail-category">{{ project.category }}</p>
            <h1 class="detail-title">{{ project.title }}<span class="cursor">_</span></h1>
            <p v-if="project.meta" class="detail-meta">{{ project.meta }}</p>
            <p v-if="project.description" class="detail-lead">{{ project.description }}</p>
            <p v-if="project.technologies?.length" class="detail-tags">
              <span v-for="item in project.technologies" :key="item" class="detail-tag">
                {{ item }}
              </span>
            </p>
            <ul v-else-if="project.highlights?.length" class="check-list detail-list">
              <li v-for="item in project.highlights" :key="item">
                <v-icon icon="mdi-check" size="16" />
                {{ item }}
              </li>
            </ul>
            <v-btn
              v-if="externalLink"
              :href="externalLink"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary detail-cta"
              variant="flat"
              append-icon="mdi-open-in-new"
            >
              Acessar projeto
            </v-btn>
          </div>
          <ProjectVisual :project="project" class="detail-visual" />
        </div>

        <div v-else class="detail-empty">
          <h1 class="detail-title">Projeto não encontrado<span class="cursor">_</span></h1>
          <p class="detail-lead">
            O projeto que você procura não existe ou ainda não foi publicado.
          </p>
        </div>
      </div>
    </header>

    <section v-if="!loading && project" class="section detail-body">
      <div class="container">
        <template v-if="steps.length">
          <h2 class="section-title steps-title">Detalhamento<span class="cursor">_</span></h2>
          <ol class="steps">
            <li v-for="(step, index) in steps" :key="step.field" class="step">
              <div class="step-head" aria-hidden="true">
                <span class="step-icon"><v-icon :icon="step.icon" size="26" /></span>
                <span v-if="index < steps.length - 1" class="step-line" />
              </div>
              <div class="step-content">
                <span class="step-number mono">{{ String(index + 1).padStart(2, '0') }}</span>
                <h3 class="step-title">{{ step.title }}</h3>
                <p class="step-text" :class="{ 'step-text--placeholder': step.placeholder }">
                  {{ step.text }}
                </p>
              </div>
            </li>
          </ol>
        </template>

        <div v-if="project.content" class="detail-content">
          <RichContent :html="project.content" />
        </div>

        <div class="detail-actions">
          <RouterLink to="/projetos" class="text-link">
            <v-icon icon="mdi-arrow-left" size="18" />
            Voltar para os projetos
          </RouterLink>
          <a
            v-if="externalLink"
            :href="externalLink"
            class="text-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Acessar projeto
            <v-icon icon="mdi-open-in-new" size="16" />
          </a>
        </div>
      </div>
    </section>

    <section v-if="!loading && !project" class="section detail-body">
      <div class="container">
        <RouterLink to="/projetos" class="text-link">
          <v-icon icon="mdi-arrow-left" size="18" />
          Voltar para os projetos
        </RouterLink>
      </div>
    </section>

    <section v-if="!loading && others.length" class="section others">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title others-title">Outros projetos<span class="cursor">_</span></h2>
          <RouterLink to="/projetos" class="text-link">Ver todos os projetos</RouterLink>
        </div>
        <ProjectGrid :projects="others" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.project-page {
  min-height: calc(100vh - var(--navbar-height));
  background: #ffffff;
  color: var(--delta-text);
}

/* Cabeçalho */
.detail-header {
  padding: 56px 0 88px;
  color: #ffffff;
}

.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 48px;
  color: #8d959a;
  font-size: 0.88rem;
}

.breadcrumb a {
  color: #c3c9cd;
  text-decoration: none;
  transition: color 0.2s ease;
}

.breadcrumb a:hover {
  color: var(--delta-cyan);
}

.breadcrumb-sep {
  color: #4f565b;
}

.breadcrumb [aria-current='page'] {
  max-width: 100%;
  overflow: hidden;
  color: var(--delta-cyan);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.detail-hero {
  display: grid;
  grid-template-columns: 9fr 11fr;
  align-items: center;
  gap: 64px;
}

.detail-category {
  margin: 0 0 14px;
  color: var(--delta-cyan);
  font-size: 0.95rem;
  font-weight: 600;
}

.detail-title {
  margin: 0;
  font-size: clamp(2.3rem, 4.6vw, 3.6rem);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -0.035em;
}

.detail-meta {
  margin: 16px 0 0;
  color: #a9b0b5;
  font-size: 1rem;
}

.detail-lead {
  margin: 24px 0 0;
  color: #c3c9cd;
  font-size: 1.15rem;
  font-weight: 300;
  line-height: 1.7;
}

.detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 28px 0 0;
}

.detail-tag {
  padding: 5px 12px;
  border: 1px solid #2c3337;
  border-radius: 999px;
  background: var(--delta-card);
  color: var(--delta-cyan-light);
  font-size: 0.85rem;
  font-weight: 600;
}

.detail-list {
  margin-top: 24px;
}

.detail-list li {
  color: #c3c9cd;
}

.detail-list .v-icon {
  color: var(--delta-cyan);
}

.detail-cta {
  margin-top: 32px;
}

.detail-visual {
  border: 1px solid var(--delta-border);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.45);
}

.detail-skeleton {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 640px;
}

.skeleton {
  display: block;
  height: 14px;
  border-radius: 6px;
  background: var(--delta-card-2);
}

.skeleton--title {
  width: 80%;
  height: 52px;
  margin-bottom: 8px;
}

.skeleton--short {
  width: 55%;
}

/* Detalhamento: etapas uma abaixo da outra, ligadas por uma linha vertical */
.steps-title {
  margin-bottom: 56px;
  font-size: clamp(1.9rem, 3.4vw, 2.6rem);
}

.steps {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}

.step {
  display: grid;
  grid-template-columns: 60px minmax(0, 1fr);
  column-gap: 36px;
}

/* Ícone e linha ocupam a altura toda da etapa, até o ícone seguinte */
.step-head {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.step-icon {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  border: 1px solid var(--delta-cyan);
  border-radius: 50%;
  background: #000000;
  color: var(--delta-cyan);
  box-shadow: 0 0 0 6px rgba(1, 185, 224, 0.1);
}

.step-line {
  flex: 1;
  width: 1px;
  margin: 14px 0 6px;
  background: linear-gradient(180deg, var(--delta-cyan), var(--delta-border-light));
}

/* Desktop: número e título à esquerda, texto à direita */
.step-content {
  display: grid;
  grid-template-columns: minmax(200px, 280px) minmax(0, 62ch);
  grid-template-rows: auto 1fr;
  column-gap: 56px;
  padding: 6px 0 64px;
}

.step:last-child .step-content {
  padding-bottom: 0;
}

.step-number {
  display: block;
  color: var(--delta-teal);
  font-size: 0.85rem;
  font-weight: 500;
}

.step-title {
  margin: 6px 0 0;
  font-size: 1.45rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.step-text {
  grid-row: 1 / 3;
  grid-column: 2;
  margin: 0;
  padding-top: 22px;
  color: var(--delta-text-muted);
  font-size: 1.02rem;
  line-height: 1.75;
  white-space: pre-line;
}

.step-text--placeholder {
  color: #8d959a;
  font-style: italic;
}

.detail-content {
  max-width: 780px;
  margin-top: 72px;
}

.detail-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  margin-top: 72px;
  padding-top: 28px;
  border-top: 1px solid var(--delta-border-light);
}

/* Outros projetos */
.others {
  background: var(--delta-light-bg);
}

.others-title {
  font-size: clamp(1.9rem, 3.4vw, 2.6rem);
}

@media (max-width: 960px) {
  .detail-hero {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  /* Título acima do texto */
  .step {
    column-gap: 24px;
  }

  .step-content {
    display: block;
    max-width: 62ch;
    padding-bottom: 44px;
  }

  .step-text {
    margin-top: 14px;
    padding-top: 0;
  }
}

@media (max-width: 600px) {
  .detail-header {
    padding: 40px 0 64px;
  }

  .breadcrumb {
    margin-bottom: 32px;
  }

  .detail-lead {
    font-size: 1.05rem;
  }

  .steps-title {
    margin-bottom: 40px;
  }

  .step {
    grid-template-columns: 52px minmax(0, 1fr);
    column-gap: 20px;
  }

  .step-icon {
    width: 52px;
    height: 52px;
  }

  .detail-actions {
    margin-top: 56px;
  }
}
</style>
