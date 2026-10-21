<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import PostGrid from '../components/blog/PostGrid.vue'
import { blogSection } from '../data/site'
import { usePosts } from '../composables/useCmsContent'

const route = useRoute()
const router = useRouter()
const { data: posts, loading } = usePosts()

onMounted(() => {
  document.title = 'Blog | Delta.io'
})

// Categorias existentes nos artigos, na ordem em que aparecem.
const categories = computed(() => [
  ...new Set(posts.value.map((post) => post.category).filter(Boolean)),
])

// O filtro fica na URL (?categoria=...) para poder ser compartilhado.
const activeCategory = computed(() => {
  const value = route.query.categoria
  return typeof value === 'string' && categories.value.includes(value) ? value : null
})

const filteredPosts = computed(() =>
  activeCategory.value
    ? posts.value.filter((post) => post.category === activeCategory.value)
    : posts.value,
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
          <span aria-current="page">Blog</span>
        </nav>
        <h1 class="page-title">{{ blogSection.title }}<span class="cursor">_</span></h1>
        <p class="page-subtitle">{{ blogSection.subtitle }}</p>
      </div>
    </header>

    <section class="list-body">
      <div class="container">
        <div
          v-if="categories.length > 1"
          class="filters cms-content"
          :class="{ 'cms-content--loading': loading }"
          role="group"
          aria-label="Filtrar por categoria"
        >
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

        <PostGrid v-if="filteredPosts.length" :posts="filteredPosts" :loading="loading" />
        <p v-else class="empty">Nenhum artigo publicado ainda.</p>
      </div>
    </section>
  </div>
</template>

<style src="./listing.css" scoped></style>
