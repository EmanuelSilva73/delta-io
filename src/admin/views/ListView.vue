<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  VAlert,
  VBtn,
  VBtnToggle,
  VIcon,
  VSkeletonLoader,
  VTextField,
  VTooltip,
} from 'vuetify/components'
import StatusChip from '../StatusChip.vue'
import { byRoute, capitalize, STATUS } from '../schema'
import * as api from '../api'
import { confirmAction, notify } from '../ui'

const props = defineProps({ section: { type: String, required: true } })
const config = computed(() => byRoute[props.section])

const items = ref([])
const counts = ref(null)
const loading = ref(true)
const error = ref('')
const search = ref('')
const status = ref('all')
const busyId = ref(null)

const canReorder = computed(() => config.value.ordered && !search.value && status.value === 'all')

let searchTimer = null
let loadSeq = 0

async function load() {
  const seq = ++loadSeq
  loading.value = true
  error.value = ''
  try {
    const params = {
      fields: config.value.listFields,
      sort: config.value.ordered ? ['ordem', 'id'] : config.value.sort,
      limit: -1,
      search: search.value.trim() || undefined,
      filter: status.value === 'all' ? undefined : { status: { _eq: status.value } },
    }
    const [list, statusCounts] = await Promise.all([
      api.listItems(config.value.key, params),
      api.countByStatus(config.value.key),
    ])
    if (seq !== loadSeq) return
    items.value = list ?? []
    counts.value = statusCounts
  } catch (e) {
    if (seq === loadSeq) error.value = api.errorMessage(e)
  } finally {
    if (seq === loadSeq) loading.value = false
  }
}

watch(
  () => props.section,
  () => {
    search.value = ''
    status.value = 'all'
    load()
  },
  { immediate: true },
)
watch(status, load)
watch(search, () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(load, 350)
})
onBeforeUnmount(() => clearTimeout(searchTimer))

function thumb(item) {
  const image = config.value.image
  return image && item[image.field] ? api.fileUrl(item[image.field], image.preset) : ''
}

function siteLink(item) {
  return item.status === 'published' ? config.value.siteUrl(item) : null
}

async function move(index, delta) {
  const before = items.value
  const next = [...before]
  const [moved] = next.splice(index, 1)
  next.splice(index + delta, 0, moved)
  items.value = next
  const changes = next
    .map((item, i) => ({ id: item.id, ordem: i + 1, old: item.ordem }))
    .filter((c) => c.ordem !== c.old)
    .map(({ id, ordem }) => ({ id, ordem }))
  busyId.value = moved.id
  try {
    await api.updateItemsBatch(config.value.key, changes)
    items.value = next.map((item, i) => ({ ...item, ordem: i + 1 }))
    notify('Ordem atualizada.')
  } catch (e) {
    items.value = before
    notify(api.errorMessage(e), 'error')
  } finally {
    busyId.value = null
  }
}

async function remove(item) {
  const name = config.value.title(item) || `${config.value.singular} #${item.id}`
  const ok = await confirmAction({
    title: `Excluir "${name}"?`,
    text: 'Isso não pode ser desfeito. Os arquivos enviados continuam guardados no servidor.',
    confirmText: 'Excluir',
    danger: true,
  })
  if (!ok) return
  busyId.value = item.id
  try {
    await api.deleteItem(config.value.key, item.id)
    notify(`${capitalize(config.value.singular)} excluído.`)
    await load()
  } catch (e) {
    notify(api.errorMessage(e), 'error')
  } finally {
    busyId.value = null
  }
}

const filters = computed(() => [
  { value: 'all', label: 'Todos', count: counts.value?.total },
  ...Object.entries(STATUS).map(([value, info]) => ({
    value,
    label: `${info.label}s`,
    count: counts.value?.[value],
  })),
])
</script>

<template>
  <header class="list-head">
    <div>
      <p class="list-head__group mono">
        &gt; {{ config.group ? `${config.group.toLowerCase()} / ` : '' }}{{ config.plural }}
      </p>
      <h1>{{ config.label }}<span class="cursor">_</span></h1>
      <p class="list-head__text">{{ config.description }}</p>
    </div>
    <v-btn
      color="primary"
      variant="flat"
      prepend-icon="mdi-plus"
      class="text-none"
      :to="`/deltaio/${config.route}/novo`"
    >
      Novo {{ config.singular }}
    </v-btn>
  </header>

  <div class="list-tools">
    <v-text-field
      v-model="search"
      :label="`Buscar ${config.plural}`"
      prepend-inner-icon="mdi-magnify"
      variant="solo-filled"
      flat
      single-line
      density="comfortable"
      hide-details
      clearable
      class="list-tools__search"
    />
    <v-btn-toggle
      v-model="status"
      mandatory
      density="comfortable"
      class="list-tools__status admin-segmented"
    >
      <v-btn v-for="f in filters" :key="f.value" :value="f.value" size="small" class="text-none">
        {{ f.label
        }}<span v-if="f.count !== undefined" class="list-tools__count">{{ f.count }}</span>
      </v-btn>
    </v-btn-toggle>
  </div>

  <p v-if="config.ordered" class="list-hint">
    <v-icon icon="mdi-swap-vertical" size="16" />
    {{
      canReorder
        ? 'Use as setas para mudar a ordem em que aparecem no site.'
        : 'Para mudar a ordem, limpe a busca e escolha "Todos".'
    }}
  </p>

  <v-alert v-if="error" type="error" variant="tonal" class="mb-4">
    {{ error }}
    <template #append>
      <v-btn variant="text" size="small" @click="load">Tentar de novo</v-btn>
    </template>
  </v-alert>

  <div v-if="loading && !items.length" class="list-items">
    <v-skeleton-loader
      v-for="n in 3"
      :key="n"
      type="list-item-avatar-two-line"
      class="list-skeleton"
    />
  </div>

  <div v-else-if="!items.length && !error" class="list-empty">
    <v-icon :icon="config.icon" size="40" color="primary" />
    <h2>
      {{ search || status !== 'all' ? 'Nada encontrado' : `Nenhum ${config.singular} ainda` }}
    </h2>
    <p v-if="search || status !== 'all'">Tente outra busca ou outro filtro.</p>
    <v-btn
      v-else
      color="primary"
      variant="flat"
      prepend-icon="mdi-plus"
      :to="`/deltaio/${config.route}/novo`"
    >
      Criar o primeiro {{ config.singular }}
    </v-btn>
  </div>

  <div
    v-else
    class="list-items card-grid card-grid--compact card-grid--panel"
    :aria-busy="loading"
  >
    <div
      v-for="(item, index) in items"
      :key="item.id"
      class="list-item"
      :class="{ 'list-item--busy': busyId === item.id }"
      :aria-disabled="busyId === item.id || undefined"
    >
      <router-link :to="`/deltaio/${config.route}/${item.id}`" class="list-item__main">
        <span
          class="list-item__thumb"
          :class="{
            'list-item__thumb--round': config.image?.round,
            'list-item__thumb--dark': config.image?.dark,
          }"
        >
          <img v-if="thumb(item)" :src="thumb(item)" alt="" loading="lazy">
          <v-icon v-else :icon="config.icon" />
        </span>
        <span class="list-item__text">
          <strong>{{ config.title(item) || 'Sem título' }}</strong>
          <small v-if="config.subtitle(item)">{{ config.subtitle(item) }}</small>
        </span>
      </router-link>

      <div class="list-item__side">
        <StatusChip :status="item.status" />
        <v-icon v-if="item.destaque" icon="mdi-star" color="warning" size="18" title="Destaque" />
        <div class="list-item__actions">
          <div v-if="canReorder" class="list-item__order" role="group" aria-label="Ordem">
            <v-btn
              icon="mdi-arrow-up"
              size="small"
              variant="text"
              :disabled="index === 0"
              :aria-label="`Subir ${config.title(item)}`"
              @click="move(index, -1)"
            />
            <v-btn
              icon="mdi-arrow-down"
              size="small"
              variant="text"
              :disabled="index === items.length - 1"
              :aria-label="`Descer ${config.title(item)}`"
              @click="move(index, 1)"
            />
          </div>
          <v-tooltip v-if="siteLink(item)" text="Ver no site" location="top">
            <template #activator="{ props: tip }">
              <v-btn
                v-bind="tip"
                icon="mdi-open-in-new"
                size="small"
                variant="text"
                :href="siteLink(item)"
                target="_blank"
                aria-label="Ver no site"
              />
            </template>
          </v-tooltip>
          <v-btn
            icon="mdi-pencil-outline"
            size="small"
            variant="text"
            class="list-item__edit"
            :to="`/deltaio/${config.route}/${item.id}`"
            :aria-label="`Editar ${config.title(item) || config.singular}`"
          />
          <v-btn
            icon="mdi-delete-outline"
            size="small"
            variant="text"
            color="error"
            :aria-label="`Excluir ${config.title(item) || config.singular}`"
            @click="remove(item)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.list-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.list-head h1 {
  margin: 0;
  color: var(--dx-text-strong);
  font-size: clamp(1.8rem, 3.6vw, 2.4rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.list-head__group {
  margin: 0 0 8px;
  color: var(--dx-accent);
  font-size: 0.8rem;
}

.list-head__text {
  max-width: 620px;
  margin: 8px 0 0;
  color: var(--dx-text-muted);
}

.list-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 10px;
}

.list-tools__search {
  flex: 1 1 240px;
}

.list-tools__count {
  margin-left: 6px;
  padding: 0 6px;
  border-radius: 8px;
  background: var(--dx-line);
  font-size: 0.75rem;
}

.list-hint {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 6px 0 14px;
  color: var(--dx-text-muted);
  font-size: 0.82rem;
}

/* Itens: linhas com divisórias finas (sem um cartão por item). */
.list-items {
  border-top: 1px solid var(--dx-line);
}

.list-skeleton {
  border-bottom: 1px solid var(--dx-line);
  background: transparent;
}

.list-empty {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 48px 16px;
  border-top: 1px solid var(--dx-line);
  border-bottom: 1px solid var(--dx-line);
  text-align: center;
}

.list-empty .v-icon {
  color: var(--dx-accent);
}

.list-empty h2 {
  margin: 0;
  color: var(--dx-text-strong);
  font-size: 1.15rem;
}

.list-empty p {
  margin: 0;
  color: var(--dx-text-muted);
}

.list-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  padding: 12px 4px;
  border-bottom: 1px solid var(--dx-line);
  transition: background 0.2s ease;
}

.list-item:hover {
  background: linear-gradient(90deg, var(--dx-hover), transparent 70%);
}

.list-item--busy {
  opacity: 0.5;
  pointer-events: none;
}

.list-item__main {
  display: flex;
  flex: 1 1 280px;
  align-items: center;
  gap: 14px;
  min-width: 0;
  color: inherit;
  text-decoration: none;
}

.list-item__main:hover strong {
  color: var(--dx-link);
}

.list-item__main:focus-visible {
  outline: 2px solid var(--dx-accent);
  outline-offset: 2px;
  border-radius: 8px;
}

.list-item__thumb {
  display: grid;
  flex: none;
  place-items: center;
  width: 72px;
  height: 46px;
  overflow: hidden;
  border: 1px solid var(--dx-line);
  border-radius: 8px;
  background: var(--dx-thumb);
  color: var(--dx-text-soft);
}

.list-item__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.list-item__thumb--dark {
  background: #000000;
}

.list-item__thumb--dark img {
  object-fit: contain;
  padding: 4px;
}

.list-item__thumb--round {
  width: 46px;
  border-radius: 50%;
}

.list-item__text {
  display: grid;
  min-width: 0;
}

.list-item__text strong {
  overflow: hidden;
  color: var(--dx-text-hi);
  font-weight: 500;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.list-item__text small {
  overflow: hidden;
  color: var(--dx-text-muted);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.list-item__side {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.list-item__actions {
  display: flex;
  align-items: center;
  color: var(--dx-text-muted);
}

.list-item__order {
  display: flex;
}

/* Celular e tablet em pé: item empilhado — miniatura + título em cima; status à esquerda
   e ações à direita embaixo, com as setas de ordem agrupadas numa pílula fácil de tocar. */
@media (max-width: 767.98px) {
  .list-head {
    align-items: stretch;
  }

  .list-head > .v-btn {
    flex: 1 1 100%;
    min-height: 48px;
  }

  .list-tools__search {
    flex-basis: 100%;
  }

  .list-item {
    gap: 6px 12px;
    padding: 12px 0 8px;
  }

  .list-item__main {
    flex-basis: 100%;
    gap: 12px;
  }

  .list-item__thumb {
    width: 56px;
    height: 42px;
  }

  .list-item__thumb--round {
    width: 42px;
  }

  .list-item__text strong {
    display: -webkit-box;
    line-height: 1.35;
    white-space: normal;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
  }

  .list-item__side {
    flex: 1 1 100%;
    justify-content: space-between;
    margin-left: 0;
  }

  .list-item__actions {
    gap: 2px;
    margin-left: auto;
  }

  .list-item__order {
    margin-right: 4px;
    border-radius: 12px;
    background: var(--dx-field-bg);
    box-shadow: 0 0 0 1px var(--dx-field-border);
  }
}

/* Telas bem estreitas: o lápis repete o toque na linha; sai para caber o resto. */
@media (max-width: 399.98px) {
  .list-item__edit {
    display: none;
  }
}

/* Itens em cards, na mesma grade e proporção de imagem dos cards do site (card-grid.css). */
.list-items.card-grid {
  border-top: 0;
}

.list-items.card-grid .list-item {
  flex-direction: column;
  align-items: stretch;
  flex-wrap: nowrap;
  gap: 0;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--dx-line);
  border-radius: 14px;
  background: var(--dx-field-bg);
}

.list-items.card-grid .list-item:hover {
  border-color: var(--dx-accent);
  background: var(--dx-field-bg);
}

.list-items.card-grid .list-item__main {
  flex: 1 1 auto;
  flex-direction: column;
  align-items: stretch;
  gap: 0;
}

.list-items.card-grid .list-item__thumb {
  width: 100%;
  height: auto;
  aspect-ratio: var(--card-media-ratio);
  border: 0;
  border-bottom: 1px solid var(--dx-line);
  border-radius: 0;
}

.list-items.card-grid .list-item__thumb .v-icon {
  font-size: 40px;
}

.list-items.card-grid .list-item__thumb--round img,
.list-items.card-grid .list-item__thumb--dark img {
  object-fit: contain;
  padding: 18px;
}

.list-items.card-grid .list-item__text {
  gap: 4px;
  padding: 14px 16px 6px;
}

.list-items.card-grid .list-item__text strong {
  display: -webkit-box;
  font-size: 1.02rem;
  line-height: 1.35;
  white-space: normal;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.list-items.card-grid .list-item__side {
  flex: 0 0 auto;
  justify-content: space-between;
  margin: 0;
  padding: 4px 8px 10px 16px;
}

/* Celular: um card por linha, compacto (miniatura ao lado do título). */
@media (max-width: 600px) {
  .list-items.card-grid .list-item__main {
    flex-direction: row;
    align-items: center;
    gap: 12px;
    padding: 12px 12px 0;
  }

  .list-items.card-grid .list-item__thumb {
    width: 96px;
    flex: none;
    border: 1px solid var(--dx-line);
    border-radius: 8px;
  }

  .list-items.card-grid .list-item__thumb .v-icon {
    font-size: 24px;
  }

  .list-items.card-grid .list-item__thumb--round img,
  .list-items.card-grid .list-item__thumb--dark img {
    padding: 6px;
  }

  .list-items.card-grid .list-item__text {
    padding: 0;
  }

  .list-items.card-grid .list-item__side {
    padding: 4px 4px 6px 12px;
  }
}
</style>
