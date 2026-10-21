<script setup>
import { computed, ref, shallowRef, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import RichContent from '../components/RichContent.vue'
import PostArt from '../components/blog/PostArt.vue'
import PostGrid from '../components/blog/PostGrid.vue'
import { cmsEnabled, fetchPostBySlug, imageUrl } from '../services/content'
import { formatDate, mapPosts, toList } from '../services/cmsMappers'
import { findStaticPost, staticPosts } from '../services/staticPosts'
import { loadPosts } from '../composables/useCmsContent'
import { gerarResumo } from '../utils/resumo'

const OTHERS_LIMIT = 3

const route = useRoute()
const loading = ref(true)
// Artigo exibido, num formato comum para o CMS e para o conteúdo estático.
const article = shallowRef(null)
// Lista usada em "Outros artigos" (a mesma fonte do artigo).
const list = shallowRef([])

function fromCms(row) {
  return {
    slug: row.slug,
    title: row.titulo,
    tags: toList(row.tags),
    meta: formatDate(row.data_publicacao || row.date_created),
    lead: '',
    description: gerarResumo(row.conteudo),
    cover: imageUrl(row.imagem_capa, 'post-capa'),
    art: null,
    html: row.conteudo ?? '',
  }
}

function fromStatic(post) {
  return {
    slug: post.slug,
    title: post.title,
    tags: post.tags,
    meta: post.date ?? '',
    lead: post.excerpt,
    description: post.excerpt,
    cover: null,
    art: post,
    html: '',
  }
}

async function load(slug) {
  loading.value = true
  article.value = null

  let cmsPosts = []
  if (cmsEnabled) {
    const [single, all] = await Promise.allSettled([fetchPostBySlug(slug), loadPosts()])
    if (single.status === 'rejected') {
      console.warn('[cms] não foi possível carregar o artigo:', single.reason)
    }
    if (all.status === 'fulfilled' && Array.isArray(all.value)) cmsPosts = all.value
    if (single.status === 'fulfilled' && single.value) {
      article.value = fromCms(single.value)
    }
  }

  if (cmsPosts.length > 0) {
    list.value = mapPosts(cmsPosts)
  } else {
    // Sem artigos no CMS (ou CMS indisponível): vale o conteúdo de site.js.
    list.value = staticPosts
    if (!article.value) {
      const post = findStaticPost(slug)
      if (post) article.value = fromStatic(post)
    }
  }

  loading.value = false
  document.title = article.value
    ? `${article.value.title} | Delta.io`
    : 'Artigo não encontrado | Delta.io'
  if (article.value?.description) {
    document.querySelector('meta[name="description"]')?.setAttribute('content', article.value.description)
  }
}

watch(
  () => route.params.slug,
  (slug) => {
    if (slug) load(String(slug))
  },
  { immediate: true },
)

const others = computed(() => {
  const current = article.value?.slug ?? String(route.params.slug ?? '')
  return list.value.filter((post) => post.slug !== current).slice(0, OTHERS_LIMIT)
})
</script>

<template>
  <div class="post-page">
    <section class="section article-page">
      <div class="container article-container">
        <RouterLink to="/blog" class="text-link back-link">
          <v-icon icon="mdi-arrow-left" size="18" />
          Voltar para o blog
        </RouterLink>

        <div v-if="loading" class="article-skeleton" aria-busy="true">
          <span class="skeleton skeleton--title" />
          <span class="skeleton skeleton--meta" />
          <span v-for="n in 6" :key="n" class="skeleton skeleton--line" />
        </div>

        <article v-else-if="article" class="article">
          <p v-if="article.tags.length" class="article-tags">
            <span v-for="tag in article.tags" :key="tag" class="article-tag">{{ tag }}</span>
          </p>
          <h1 class="article-title">{{ article.title }}<span class="cursor">_</span></h1>
          <p v-if="article.meta" class="article-meta">{{ article.meta }}</p>
          <p v-if="article.lead" class="article-lead">{{ article.lead }}</p>
          <img
            v-if="article.cover"
            :src="article.cover"
            :alt="article.title"
            class="article-cover"
          />
          <PostArt v-else-if="article.art" :post="article.art" eager class="article-art" />
          <RichContent v-if="article.html" :html="article.html" />
          <p v-else class="article-placeholder">[Conteúdo completo do artigo a confirmar]</p>
        </article>

        <div v-else class="article-empty">
          <h1 class="article-title">Artigo não encontrado<span class="cursor">_</span></h1>
          <p class="article-lead">
            O artigo que você procura não existe ou ainda não foi publicado.
          </p>
        </div>
      </div>
    </section>

    <section v-if="!loading && others.length" class="section others">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title others-title">Outros artigos<span class="cursor">_</span></h2>
          <RouterLink to="/blog" class="text-link">Ver todos os artigos</RouterLink>
        </div>
        <PostGrid :posts="others" />
      </div>
    </section>
  </div>
</template>

<style src="./article.css" scoped></style>

<style scoped>
.article-page {
  min-height: 0;
  padding-bottom: 96px;
}

.article-art {
  margin: 40px 0;
  aspect-ratio: 16 / 8;
}

.article-art :deep(svg) {
  width: 22%;
}

.article-placeholder {
  margin: 0;
  padding: 24px 0 0;
  border-top: 1px solid var(--delta-border-light);
  color: #7a8287;
  font-size: 1.05rem;
  font-style: italic;
}

.others {
  background: var(--delta-light-bg);
  color: var(--delta-text);
}

.others-title {
  font-size: clamp(1.9rem, 3.4vw, 2.6rem);
}

@media (max-width: 600px) {
  .article-page {
    padding-bottom: 72px;
  }

  .article-art {
    margin: 28px 0;
    aspect-ratio: 16 / 10;
  }

  .article-art :deep(svg) {
    width: 30%;
  }
}
</style>
