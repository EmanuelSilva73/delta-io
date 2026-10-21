<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import PostGrid from './blog/PostGrid.vue'
import { blogSection } from '../data/site'
import { usePosts } from '../composables/useCmsContent'

const HOME_LIMIT = 6

const { data: posts, loading } = usePosts()

// A Home mostra os mais recentes; a lista completa fica em /blog.
const visiblePosts = computed(() => posts.value.slice(0, HOME_LIMIT))
</script>

<template>
  <section id="blog" class="section blog">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="section-title">{{ blogSection.title }}<span class="cursor">_</span></h2>
          <p class="section-subtitle">{{ blogSection.subtitle }}</p>
        </div>
        <RouterLink :to="blogSection.link.href" class="text-link">
          {{ blogSection.link.label }}
        </RouterLink>
      </div>

      <PostGrid :posts="visiblePosts" :loading="loading" />
    </div>
  </section>
</template>

<style scoped>
.blog {
  background: var(--delta-light-bg);
  color: var(--delta-text);
}
</style>
