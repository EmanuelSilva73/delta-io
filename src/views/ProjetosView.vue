<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import ProjectGrid from '../components/projects/ProjectGrid.vue'
import { projectsSection } from '../data/site'
import { useProjetos } from '../composables/useCmsContent'

// Filtro por categoria só aparece com uma lista maior (com poucos projetos não ajuda).
const FILTER_MIN_PROJECTS = 4

const route = useRoute()
const router = useRouter()
const { data: projects, loading } = useProjetos()

onMounted(() => {
  document.title = 'Projetos | Delta.io'
})

const categories = computed(() => [
  ...new Set(projects.value.map((project) => project.category).filter(Boolean)),
])

const showFilters = computed(
  () => categories.value.length > 1 && projects.value.length >= FILTER_MIN_PROJECTS,
)

const activeCategory = computed(() => {
  const value = route.query.categoria
  return showFilters.value && typeof value === 'string' && categories.value.includes(value)
    ? value
    : null
})

const filteredProjects = computed(() =>
  activeCategory.value
    ? projects.value.filter((project) => project.category === activeCategory.value)
    : projects.value,
)

function selectCategory(category) {
  const query = { ...route.query }
  if (category) query.categoria = category
  else delete query.categoria
  router.replace({ query })
}
</script>

<template>
  <div class="list-page">
    <header class="page-header dot-grid">
      <div class="container">
        <nav class="breadcrumb mono" aria-label="Você está em">
          <RouterLink to="/">Início</RouterLink>
          <span class="breadcrumb-sep" aria-hidden="true">/</span>
          <span aria-current="page">Projetos</span>
        </nav>
        <h1 class="page-title">{{ projectsSection.title }}<span class="cursor">_</span></h1>
        <p class="page-subtitle">{{ projectsSection.subtitle }}</p>
      </div>
    </header>

    <section class="list-body">
      <div class="container">
        <div v-if="showFilters" class="filters" role="group" aria-label="Filtrar por categoria">
          <button
            type="button"
            class="chip"
            :class="{ 'chip--active': !activeCategory }"
            :aria-pressed="!activeCategory"
            @click="selectCategory(null)"
          >
            Todos
          </button>
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            class="chip"
            :class="{ 'chip--active': activeCategory === category }"
            :aria-pressed="activeCategory === category"
            @click="selectCategory(category)"
          >
            {{ category }}
          </button>
        </div>

        <ProjectGrid
          v-if="filteredProjects.length"
          :projects="filteredProjects"
          :loading="loading"
        />
        <p v-else class="empty">Nenhum projeto publicado ainda.</p>
      </div>
    </section>
  </div>
</template>

<style src="./listing.css" scoped></style>
