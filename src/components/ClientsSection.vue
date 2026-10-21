<script setup>
import { computed, ref } from 'vue'
import { clients, clientsSection, testimonials } from '../data/site'
import { loadClientes, loadDepoimentos, useCmsCollection } from '../composables/useCmsContent'
import { mapClientLogos, mapDepoimentos } from '../services/cmsMappers'
import CajuinaCard from './clients/CajuinaCard.vue'
import TestimonialCarousel from './clients/TestimonialCarousel.vue'

// Directus: Clientes e feedbacks (Clientes e Depoimentos); título e subtítulo são fixos.
// Logos: clientes publicados com logo. Depoimentos: publicados; sem nenhum, ficam os de site.js.
const { data: logos, loading: loadingLogos } = useCmsCollection({
  label: 'clientes',
  load: loadClientes,
  map: mapClientLogos,
  fallback: clients,
})
const { data: quotes, loading: loadingQuotes } = useCmsCollection({
  label: 'depoimentos',
  load: loadDepoimentos,
  map: mapDepoimentos,
  fallback: testimonials,
})

// Só entram logos cadastrados no CMS; um logo cuja imagem não carrega sai da lista.
const failedLogos = ref(new Set())
const visibleLogos = computed(() =>
  logos.value.filter((client) => !failedLogos.value.has(client.id)),
)

function onLogoError(client) {
  failedLogos.value = new Set(failedLogos.value).add(client.id)
}

const logoLink = (client) =>
  client.url ? { href: client.url, target: '_blank', rel: 'noopener noreferrer' } : {}
</script>

<template>
  <section id="clientes" class="section clients">
    <div class="container">
      <h2 class="section-title">{{ clientsSection.title }}<span class="cursor">_</span></h2>
      <p class="section-subtitle">{{ clientsSection.subtitle }}</p>

      <div
        v-if="visibleLogos.length"
        class="logos cms-content"
        :class="{ 'cms-content--loading': loadingLogos }"
      >
        <component
          :is="client.url ? 'a' : 'div'"
          v-for="client in visibleLogos"
          :key="client.id"
          v-bind="logoLink(client)"
          class="logo-box"
        >
          <img
            :src="client.logo"
            :alt="client.name"
            class="logo-img"
            loading="lazy"
            decoding="async"
            @error="onLogoError(client)"
          >
        </component>
      </div>

      <div class="testimonials">
        <TestimonialCarousel
          v-if="quotes.length"
          :items="quotes"
          class="cms-content"
          :class="{ 'cms-content--loading': loadingQuotes }"
        />
        <CajuinaCard />
      </div>
    </div>
  </section>
</template>

<style scoped>
.clients {
  background: #000000;
  color: #ffffff;
}

.clients .section-subtitle {
  color: #c3c9cd;
}

/* Mesmo tamanho de cartão de antes (6 por linha); linhas incompletas ficam centralizadas */
.logos {
  --logo-cols: 6;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  margin-top: 56px;
}

.logo-box {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 calc((100% - (var(--logo-cols) - 1) * 16px) / var(--logo-cols));
  height: 96px;
  padding: 0 16px;
  border: 1px solid var(--delta-border);
  border-radius: 8px;
  background: var(--delta-card);
}

a.logo-box {
  text-decoration: none;
  transition: border-color 0.2s ease;
}

a.logo-box:hover {
  border-color: var(--delta-cyan);
}

.logo-img {
  max-width: 100%;
  max-height: 56px;
  object-fit: contain;
}

.testimonials {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 24px;
  margin-top: 56px;
}

@media (max-width: 960px) {
  .logos {
    --logo-cols: 3;
  }

  .testimonials {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .logos {
    --logo-cols: 2;
  }
}
</style>
