<script setup>
/**
 * Saúde do site: checklist calculado ao vivo com os dados do Directus.
 *
 * Regra da porcentagem: cada item vale o mesmo peso (1). Item "ok" soma 1;
 * pendente soma 0. Saúde = itens ok ÷ total de itens × 100 (arredondado).
 * Itens do tipo "sem X" (ex.: clientes sem logo) ficam ok quando não há nenhum caso.
 */
import { computed, onMounted, ref } from 'vue'
import { VIcon, VProgressLinear, VSkeletonLoader } from 'vuetify/components'
import { errorMessage, getSingleton, listItems } from './api'

const loading = ref(true)
const error = ref('')
const data = ref(null)

const all = (collection, fields) => listItems(collection, { fields, limit: -1 }).then((r) => r ?? [])
const filled = (v) => (Array.isArray(v) ? v.length > 0 : v !== null && v !== undefined && String(v).trim() !== '')
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`

onMounted(async () => {
  try {
    const [sobre, posts, clientes, depoimentos, projetos] = await Promise.all([
      getSingleton('delta_io'),
      all('posts', ['id', 'status', 'imagem_capa']),
      all('clientes', ['id', 'logo']),
      all('depoimentos', ['id', 'status']),
      all('projetos', ['id', 'status', 'imagem']),
    ])
    data.value = { sobre: sobre ?? {}, posts, clientes, depoimentos, projetos }
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    loading.value = false
  }
})

// Link para o item quando há só um caso; senão, para a lista da seção.
const linkTo = (route, rows) => (rows.length === 1 ? `/deltaio/${route}/${rows[0].id}` : `/deltaio/${route}`)

const items = computed(() => {
  if (!data.value) return []
  const { sobre, posts, clientes, depoimentos, projetos } = data.value
  const pub = (rows) => rows.filter((r) => r.status === 'published')
  const postsSemCapa = pub(posts).filter((p) => !p.imagem_capa)
  const rascunhos = posts.filter((p) => p.status === 'draft')
  const clientesSemLogo = clientes.filter((c) => !c.logo)
  const projetosSemImagem = projetos.filter((p) => !p.imagem)
  return [
    { ok: filled(sobre.email), text: 'E-mail de contato', to: '/deltaio/sobre' },
    { ok: filled(sobre.whatsapp), text: 'WhatsApp', to: '/deltaio/sobre' },
    { ok: filled(sobre.endereco), text: 'Endereço', to: '/deltaio/sobre' },
    { ok: filled(sobre.redes_sociais), text: 'Redes sociais', to: '/deltaio/sobre' },
    { ok: pub(posts).length > 0, text: 'Artigo publicado no blog', to: '/deltaio/blog' },
    {
      ok: postsSemCapa.length === 0,
      text: postsSemCapa.length ? `${plural(postsSemCapa.length, 'artigo publicado', 'artigos publicados')} sem capa` : 'Artigos publicados com capa',
      to: linkTo('blog', postsSemCapa),
    },
    {
      ok: rascunhos.length === 0,
      text: rascunhos.length ? `${plural(rascunhos.length, 'rascunho pendente', 'rascunhos pendentes')} no blog` : 'Nenhum rascunho pendente no blog',
      to: linkTo('blog', rascunhos),
    },
    {
      ok: clientesSemLogo.length === 0,
      text: clientesSemLogo.length ? `${plural(clientesSemLogo.length, 'cliente', 'clientes')} sem logo` : 'Clientes com logo',
      to: linkTo('clientes', clientesSemLogo),
    },
    { ok: pub(depoimentos).length > 0, text: 'Depoimento publicado', to: '/deltaio/depoimentos' },
    {
      ok: projetosSemImagem.length === 0,
      text: projetosSemImagem.length ? `${plural(projetosSemImagem.length, 'projeto', 'projetos')} sem imagem` : 'Projetos com imagem',
      to: linkTo('projetos', projetosSemImagem),
    },
    { ok: pub(projetos).length > 0, text: 'Projeto publicado', to: '/deltaio/projetos' },
  ]
})

const percent = computed(() =>
  items.value.length ? Math.round((items.value.filter((i) => i.ok).length / items.value.length) * 100) : 0,
)
// Pendentes primeiro: é o que precisa de ação.
const sorted = computed(() => [...items.value].sort((a, b) => Number(a.ok) - Number(b.ok)))
</script>

<template>
  <section class="health" aria-labelledby="health-title">
    <header class="health__head">
      <h2 id="health-title" class="health__title mono">&gt; saúde do site</h2>
      <span v-if="!loading && !error" class="health__pct mono">{{ percent }}%</span>
    </header>
    <v-progress-linear
      :model-value="percent"
      :indeterminate="loading"
      color="#01B9E0"
      bg-color="#ffffff"
      bg-opacity="0.08"
      height="6"
      rounded
      class="health__bar"
      :aria-label="`Saúde do site: ${percent}%`"
    />
    <p v-if="error" class="health__error">{{ error }}</p>
    <v-skeleton-loader v-else-if="loading" type="list-item, list-item, list-item" class="health__skeleton" />
    <ul v-else class="health__list">
      <li v-for="item in sorted" :key="item.text">
        <router-link :to="item.to" class="health__row" :class="{ 'health__row--ok': item.ok }">
          <v-icon
            :icon="item.ok ? 'mdi-check-circle' : 'mdi-alert-circle-outline'"
            :color="item.ok ? '#01B9E0' : 'warning'"
            size="18"
          />
          <span class="health__text">{{ item.text }}</span>
          <span class="health__state mono">{{ item.ok ? 'ok' : 'pendente' }}</span>
          <v-icon icon="mdi-chevron-right" size="18" class="health__go" />
        </router-link>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.health {
  padding: 16px 18px 10px;
  border: 1px solid var(--dx-line);
  border-radius: 14px;
  background: var(--dx-field-bg);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18), 0 1px 2px rgba(0, 0, 0, 0.12);
}

.health__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}

.health__title {
  margin: 0;
  color: #01b9e0;
  font-size: 0.85rem;
  font-weight: 500;
}

.health__pct {
  color: var(--dx-text-strong);
  font-size: 1.5rem;
  font-weight: 700;
}

.health__bar {
  margin-bottom: 8px;
}

.health__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 24px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.health__row {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 6px 4px;
  border-bottom: 1px solid var(--dx-line);
  color: var(--dx-text-hi);
  text-decoration: none;
  transition: background 0.2s ease;
}

.health__row:hover {
  background: var(--dx-hover);
}

.health__row--ok {
  color: var(--dx-text-muted);
}

.health__text {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  font-size: 0.9rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.health__state {
  font-size: 0.72rem;
  color: var(--dx-text-soft);
}

.health__row:not(.health__row--ok) .health__state {
  color: rgb(var(--v-theme-warning));
}

.health__go {
  color: var(--dx-text-soft);
}

.health__error {
  margin: 8px 0;
  color: rgb(var(--v-theme-error));
}

.health__skeleton {
  background: transparent;
}

@media (max-width: 760px) {
  .health__list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .health {
    padding: 12px 12px 6px;
  }

  .health__row {
    min-height: 36px;
    gap: 8px;
  }

  .health__text {
    font-size: 0.85rem;
  }
}
</style>