<script setup>
// Artigo do blog. O texto é carregado antes de a página abrir (src/router/index.js).
import { computed, shallowRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { artigos, dataPorExtenso } from '../blog'
import { whatsappHref } from '../contact'
import ArtigoCard from '../components/ArtigoCard.vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'

const route = useRoute()
// Guarda o artigo para o texto não sumir enquanto a próxima página abre.
const artigo = shallowRef(route.meta.artigo)
watch(
  () => route.meta.artigo,
  (novo) => {
    if (novo) artigo.value = novo
  },
)

const outros = computed(() => {
  const resto = artigos.filter((a) => a.slug !== artigo.value.slug)
  const mesma = (a) => a.categoria === artigo.value.categoria
  return [...resto.filter(mesma), ...resto.filter((a) => !mesma(a))].slice(0, 3)
})
const compartilhar = computed(
  () =>
    'https://wa.me/?text=' +
    encodeURIComponent(`${artigo.value.titulo}\nhttps://deltaio.com.br/blog/${artigo.value.slug}`),
)
</script>

<template>
  <div style="font-family: Inter, system-ui, sans-serif; color: #0f1b2d; background: #ffffff">
    <SiteHeader accent="#1D4ED8" caju="#F59E4A" :home="false" />

    <article :key="artigo.slug">
      <section class="dl-blog-topo">
        <div>
          <nav aria-label="Você está em">
            <ol>
              <li><a class="hv-nav" href="/">Início</a></li>
              <li aria-hidden="true">›</li>
              <li><a class="hv-nav" href="/blog">Blog</a></li>
            </ol>
          </nav>
          <h1>{{ artigo.titulo }}</h1>
          <p>{{ artigo.resumo }}</p>
          <div class="dl-blog-info">
            <strong>{{ artigo.autor }}</strong>
            <time :datetime="artigo.data.slice(0, 10)">{{ dataPorExtenso(artigo.data) }}</time>
            <span>{{ artigo.minutos }} min de leitura</span>
          </div>
        </div>
      </section>

      <div class="dl-blog-artigo">
        <img
          v-if="artigo.foto"
          class="dl-blog-foto"
          :src="artigo.foto.capa"
          :alt="artigo.foto.alt"
          width="1280"
          height="720"
        />
        <!-- eslint-disable-next-line vue/no-v-html -- limpo por sanitize-html ao sair do painel -->
        <div class="dl-blog-texto" v-html="artigo.html"></div>
        <div class="dl-blog-acoes">
          <a class="hv-soft" :href="compartilhar" target="_blank" rel="noopener">
            Compartilhar no WhatsApp
          </a>
          <a
            class="hv-primary"
            :href="whatsappHref(`Olá! Li o artigo “${artigo.titulo}” no site e quero saber mais.`)"
            target="_blank"
            rel="noopener"
          >
            Falar com a Delta.io
          </a>
        </div>
      </div>
    </article>

    <section v-if="outros.length" style="position: relative; z-index: 2; background: #f6f8fb">
      <div class="dl-blog-lista">
        <h2 style="margin: 0; font-weight: 700">Leia também</h2>
        <div class="dl-artigos">
          <ArtigoCard v-for="a in outros" :key="a.slug" :artigo="a" />
        </div>
      </div>
    </section>

    <SiteFooter accent="#1D4ED8" caju="#F59E4A" :home="false" />
  </div>
</template>
