<script setup>
import { computed } from 'vue'
import { sanitizeHtml } from '../services/sanitize'

const props = defineProps({
  html: { type: String, default: '' },
})

const safeHtml = computed(() => sanitizeHtml(props.html))
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -- HTML sanitizado com DOMPurify -->
  <div class="rich-content" v-html="safeHtml" />
</template>

<style scoped>
.rich-content {
  color: var(--delta-text-muted);
  font-size: 1.08rem;
  line-height: 1.8;
}

.rich-content :deep(h1),
.rich-content :deep(h2),
.rich-content :deep(h3) {
  margin: 2em 0 0.6em;
  color: var(--delta-text);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.rich-content :deep(h1) {
  font-size: 1.9rem;
}

.rich-content :deep(h2) {
  font-size: 1.6rem;
}

.rich-content :deep(h3) {
  font-size: 1.3rem;
}

.rich-content :deep(p),
.rich-content :deep(ul),
.rich-content :deep(ol),
.rich-content :deep(blockquote),
.rich-content :deep(pre) {
  margin: 0 0 1.2em;
}

.rich-content :deep(ul),
.rich-content :deep(ol) {
  padding-left: 1.4em;
}

.rich-content :deep(li + li) {
  margin-top: 0.35em;
}

.rich-content :deep(strong) {
  color: var(--delta-text);
  font-weight: 600;
}

.rich-content :deep(a) {
  color: var(--delta-teal);
  font-weight: 600;
}

.rich-content :deep(img),
.rich-content :deep(video),
.rich-content :deep(iframe) {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 1.6em auto;
  border-radius: 12px;
}

.rich-content :deep(blockquote) {
  padding-left: 20px;
  border-left: 3px solid var(--delta-cyan);
  color: var(--delta-text);
  font-style: italic;
}

.rich-content :deep(code) {
  padding: 0.1em 0.35em;
  border-radius: 4px;
  background: var(--delta-light-bg);
  font-family: var(--font-mono);
  font-size: 0.9em;
}

.rich-content :deep(pre) {
  overflow-x: auto;
  padding: 18px 20px;
  border-radius: 10px;
  background: var(--delta-ink);
  color: #e6eaed;
}

.rich-content :deep(pre code) {
  padding: 0;
  background: none;
  color: inherit;
}

.rich-content :deep(hr) {
  margin: 2.4em 0;
  border: 0;
  border-top: 1px solid var(--delta-border-light);
}

.rich-content :deep(> :first-child) {
  margin-top: 0;
}
</style>
