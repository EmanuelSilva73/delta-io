<script setup>
import { RouterLink } from 'vue-router'
import PostArt from './PostArt.vue'

const props = defineProps({
  post: { type: Object, required: true },
  headingLevel: { type: String, default: 'h3' },
})

// Artigos com slug abrem /blog/:slug; os demais usam o link informado.
const link = () => (props.post.internal ? { to: props.post.url } : { href: props.post.url })
</script>

<template>
  <article class="post">
    <component :is="post.internal ? RouterLink : 'a'" v-bind="link()" class="post-link">
      <PostArt :post="post" class="post-card-art" />
      <p v-if="post.category" class="post-category">{{ post.category }}</p>
      <component :is="headingLevel" class="post-title">{{ post.title }}</component>
      <p v-if="post.excerpt" class="post-excerpt">{{ post.excerpt }}</p>
      <p v-if="post.date" class="post-date">{{ post.date }}</p>
    </component>
  </article>
</template>

<style scoped>
.post-link {
  display: block;
  color: inherit;
  text-decoration: none;
}

.post-card-art {
  margin-bottom: 24px;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.post-link:hover .post-card-art {
  transform: translateY(-4px);
  box-shadow: 0 18px 40px rgba(15, 19, 22, 0.18);
}

.post-category {
  margin: 0 0 10px;
  color: var(--delta-teal);
  font-size: 0.85rem;
  font-weight: 600;
}

.post-title {
  margin: 0;
  font-size: 1.3rem;
  font-weight: 600;
  line-height: 1.35;
  transition: color 0.2s ease;
}

.post-link:hover .post-title {
  color: var(--delta-teal);
}

.post-excerpt {
  margin: 14px 0 0;
  color: var(--delta-text-muted);
  font-size: 0.98rem;
  line-height: 1.7;
}

.post-date {
  margin: 18px 0 0;
  color: #7a8287;
  font-size: 0.85rem;
}
</style>
