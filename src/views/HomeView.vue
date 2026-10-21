<script setup>
import { onMounted } from 'vue'
import HeroSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import BlogSection from '../components/BlogSection.vue'
import ClientsSection from '../components/ClientsSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import FollowSection from '../components/FollowSection.vue'
import ContactSection from '../components/ContactSection.vue'
import { site } from '../data/site'

// SEO padrão da página inicial: fixo em site.js (site.seo).
onMounted(() => {
  const { title, description } = site.seo
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
})
</script>

<template>
  <HeroSection />
  <AboutSection />
  <BlogSection />
  <ClientsSection />
  <ProjectsSection />
  <FollowSection />
  <ContactSection />
</template>
