<script setup>
import ProjectCard from './ProjectCard.vue'

defineProps({
  projects: { type: Array, required: true },
  loading: { type: Boolean, default: false },
})
</script>

<template>
  <div class="project-grid card-grid card-grid--projects cms-content" :class="{ 'cms-content--loading': loading }">
    <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
  </div>
</template>

