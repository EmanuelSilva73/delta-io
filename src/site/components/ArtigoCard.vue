<script setup>
// Cartão de um artigo do blog (página inicial, /blog e "Leia também").
import { dataPorExtenso, visual } from '../blog'

defineProps({
  artigo: { type: Object, required: true },
  nivel: { type: String, default: 'h3' },
})
</script>

<template>
  <a class="hv-card dl-artigo" :href="`/blog/${artigo.slug}`">
    <img
      v-if="artigo.foto"
      class="dl-artigo-capa"
      :src="artigo.foto.cartao"
      :alt="artigo.foto.alt"
      width="720"
      height="405"
      loading="lazy"
    />
    <span
      v-else
      class="dl-artigo-capa"
      :style="{ background: visual(artigo.categoria).bg, color: visual(artigo.categoria).fg }"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24"><path :d="visual(artigo.categoria).icone"></path></svg>
    </span>
    <span class="dl-artigo-corpo">
      <span class="dl-artigo-cat">{{ artigo.categoria }}</span>
      <component :is="nivel" class="dl-artigo-titulo">{{ artigo.titulo }}</component>
      <span class="dl-artigo-resumo">{{ artigo.resumo }}</span>
      <span class="dl-artigo-data">
        <time :datetime="artigo.data.slice(0, 10)">{{ dataPorExtenso(artigo.data) }}</time>
        <span>{{ artigo.minutos }} min de leitura</span>
      </span>
    </span>
  </a>
</template>
