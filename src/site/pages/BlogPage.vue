<script setup>
// Blog: lista de artigos, com filtro por categoria.
import { computed, ref } from 'vue'
import { artigos } from '../blog'
import ArtigoCard from '../components/ArtigoCard.vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'

const categorias = ['Todos', ...new Set(artigos.map((a) => a.categoria))]
const categoria = ref('Todos')
const lista = computed(() =>
  categoria.value === 'Todos' ? artigos : artigos.filter((a) => a.categoria === categoria.value),
)
</script>

<template>
  <div style="font-family: Inter, system-ui, sans-serif; color: #0f1b2d; background: #f6f8fb">
    <SiteHeader accent="#1D4ED8" caju="#F59E4A" :home="false" />

    <section class="dl-blog-topo">
      <div>
        <nav aria-label="Você está em">
          <ol>
            <li><a class="hv-nav" href="/">Início</a></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">Blog</li>
          </ol>
        </nav>
        <h1>Blog da Delta.io</h1>
        <p>
          Transparência pública, sites e sistemas explicados de forma simples, para quem trabalha em
          prefeituras, câmaras e empresas.
        </p>
      </div>
    </section>

    <section style="position: relative; z-index: 2; background: #ffffff">
      <div class="dl-blog-lista">
        <div
          v-if="categorias.length > 2"
          class="dl-blog-filtros"
          role="group"
          aria-label="Filtrar por categoria"
        >
          <button
            v-for="c in categorias"
            :key="c"
            type="button"
            class="hv-press"
            :aria-pressed="c === categoria ? 'true' : 'false'"
            @click="categoria = c"
          >
            {{ c }}
          </button>
        </div>
        <div v-if="lista.length" class="dl-artigos">
          <ArtigoCard v-for="a in lista" :key="a.slug" :artigo="a" nivel="h2" />
        </div>
        <p v-else style="margin: 0; font-size: 17px; color: #475569">
          Os primeiros artigos chegam em breve.
        </p>
      </div>
    </section>

    <SiteFooter accent="#1D4ED8" caju="#F59E4A" :home="false" />
  </div>
</template>
