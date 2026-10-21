<script setup>
import BlogPostCard from './BlogPostCard.vue'

defineProps({
  posts: { type: Array, required: true },
  loading: { type: Boolean, default: false },
})
</script>

<template>
  <div class="posts card-grid card-grid--posts cms-content" :class="{ 'cms-content--loading': loading }">
    <BlogPostCard v-for="post in posts" :key="post.id" :post="post" />
  </div>
</template>

