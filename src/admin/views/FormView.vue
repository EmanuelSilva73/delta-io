<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { onBeforeRouteLeave, useRouter } from 'vue-router'
import {
  VAlert,
  VBtn,
  VCol,
  VForm,
  VIcon,
  VProgressLinear,
  VRow,
  VSelect,
  VSkeletonLoader,
} from 'vuetify/components'
import FormField from '../FormField.vue'
import StatusChip from '../StatusChip.vue'
import { RULES, STATUS, byRoute, capitalize, dataFields, slugify } from '../schema'
import * as api from '../api'
import { confirmAction, notify } from '../ui'

const props = defineProps({
  section: { type: String, required: true },
  id: { type: String, default: null },
})
const router = useRouter()

const config = computed(() => byRoute[props.section])
const isSingleton = computed(() => !!config.value.singleton)
const isNew = computed(() => !isSingleton.value && !props.id)
const fields = computed(() => dataFields(config.value).filter((f) => f.type !== 'status'))
const statusOptions = Object.entries(STATUS).map(([value, info]) => ({ value, title: info.label }))
const hasStatus = computed(() => config.value.fields.some((f) => f.type === 'status'))
const slugField = computed(() => fields.value.find((f) => f.type === 'slug'))

const form = ref(null)
const values = ref({})
const saved = ref({})
const baseline = ref({})
const loading = ref(true)
const saving = ref(false)
const loadError = ref('')
const fieldErrors = ref({})
const slugTouched = ref(false)
const relationOptions = ref({})

// Blocos do formulário: cada "section" abre um cartão; avisos viram alertas.
const blocks = computed(() => {
  const list = [{ title: null, icon: null, items: [] }]
  for (const f of config.value.fields) {
    if (f.type === 'status') continue
    if (f.type === 'section') { list.push({ title: f.title, icon: f.icon, items: [] }); continue }
    const split = config.value.split
    if (split && (split.fields.includes(f.key) || split.cover === f.key)) {
      // Linha única "campos + capa": entra no lugar do primeiro campo do grupo.
      if (list.some((b) => b.items.some((i) => i.type === 'split'))) continue
      const byKey = (k) => config.value.fields.find((x) => x.key === k)
      list[list.length - 1].items.push({
        type: 'split',
        key: '__split',
        left: split.fields.map(byKey).filter(Boolean),
        cover: byKey(split.cover),
      })
      continue
    }
    list[list.length - 1].items.push(f)
  }
  return list.filter((b) => b.items.length)
})

const crumb = computed(() => {
  if (isSingleton.value) return 'configurações / contato'
  const base = [config.value.group, config.value.label].filter(Boolean).join(' / ')
  return `${base} / ${isNew.value ? 'novo' : 'editar'}`.toLowerCase()
})

// Grade do formulário: campos curtos lado a lado em telas largas (lg+); textos longos,
// editor, envio de arquivo, redes e avisos sempre na largura toda.
const FULL_WIDTH = new Set(['textarea', 'rich', 'file', 'social', 'notice'])
function columns(field) {
  if (FULL_WIDTH.has(field.type) || field.type === 'split') return { md: 12 }
  // Título e o endereço gerado dele ficam em linhas próprias, um embaixo do outro.
  if (field.type === 'slug' || field.key === slugField.value?.from || field.key === config.value.lead) {
    return { md: 12 }
  }
  return field.half ? { md: 6 } : { md: 12, lg: 6 }
}

const heading = computed(() => {
  if (isSingleton.value) return config.value.label
  const name = capitalize(config.value.singular)
  return isNew.value ? `Novo ${config.value.singular}` : `Editar ${name.toLowerCase()}`
})

// ---------------------------------------------------------------------------
// Valores: formato do formulário <-> formato do Directus
// ---------------------------------------------------------------------------
function emptyValue(field) {
  if (field.type === 'tags' || field.type === 'social') return []
  if (field.type === 'boolean') return false
  return null
}

function fromApi(field, raw) {
  if (raw === null || raw === undefined) return emptyValue(field)
  if (field.type === 'tags') {
    return Array.isArray(raw)
      ? raw
      : String(raw)
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
  }
  if (field.type === 'social') return Array.isArray(raw) ? raw.map((r) => ({ ...r })) : []
  if (field.type === 'file' || field.type === 'relation')
    return typeof raw === 'object' ? raw.id : raw
  return raw
}

function toApi(field, value) {
  if (field.type === 'boolean') return !!value
  if (field.type === 'tags') {
    const list = (value || []).map((t) => String(t).trim()).filter(Boolean)
    return list.length ? [...new Set(list)] : null
  }
  if (field.type === 'social') {
    const rows = (value || [])
      .filter((r) => r.rede && r.url)
      .map((r) => ({ rede: r.rede, url: r.url.trim() }))
    return rows.length ? rows : null
  }
  if (typeof value === 'string') {
    const text = field.type === 'rich' ? value : value.trim()
    return text === '' ? null : text
  }
  return value ?? null
}

function payloadFrom(source) {
  const out = {}
  for (const f of fields.value) out[f.key] = toApi(f, source[f.key])
  if (hasStatus.value) out.status = source.status || 'draft'
  return out
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const dirty = computed(() => !loading.value && !same(payloadFrom(values.value), baseline.value))

// ---------------------------------------------------------------------------
// Carregar
// ---------------------------------------------------------------------------
async function loadRelations() {
  const needed = [
    ...new Set(fields.value.filter((f) => f.type === 'relation').map((f) => f.collection)),
  ]
  for (const collection of needed) {
    const rows = await api.listItems(collection, {
      fields: ['id', 'nome', 'status'],
      sort: ['nome'],
      limit: -1,
    })
    relationOptions.value[collection] = (rows ?? []).map((r) => ({
      title:
        r.status === 'published' ? r.nome : `${r.nome} (${STATUS[r.status]?.label.toLowerCase()})`,
      value: r.id,
    }))
  }
}

async function load() {
  loading.value = true
  loadError.value = ''
  fieldErrors.value = {}
  try {
    let item = {}
    if (isSingleton.value) item = (await api.getSingleton(config.value.key)) ?? {}
    else if (props.id) item = await api.getItem(config.value.key, props.id)
    const next = { status: item.status || 'draft' }
    for (const f of fields.value) next[f.key] = fromApi(f, item[f.key])
    values.value = next
    saved.value = item
    baseline.value = payloadFrom(next)
    // Slug já salvo fica fixo (links publicados não podem quebrar).
    slugTouched.value = !isNew.value && Boolean(item[slugField.value?.key])
    await loadRelations()
  } catch (e) {
    loadError.value =
      e.status === 403 && props.id
        ? `${capitalize(config.value.singular)} não encontrado (talvez já tenha sido excluído).`
        : api.errorMessage(e)
  } finally {
    loading.value = false
  }
}

watch(() => [props.section, props.id], load, { immediate: true })

// Slug sempre gerado do título até o item ser salvo com slug; depois fica fixo.
watch(
  () => slugField.value && values.value[slugField.value.from],
  (title) => {
    if (slugField.value && !slugTouched.value) {
      values.value[slugField.value.key] = slugify(title)
    }
  },
)


// ---------------------------------------------------------------------------
// Salvar / excluir
// ---------------------------------------------------------------------------
function labelOf(key) {
  return fields.value.find((f) => f.key === key)?.label || key
}

async function focusFirstError() {
  await nextTick()
  document
    .querySelector('.admin-form .v-input--error, .admin-form .form-field__error')
    ?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })
}

async function save() {
  fieldErrors.value = {}
  const { valid } = await form.value.validate()
  if (!valid) {
    notify('Revise os campos marcados em vermelho.', 'error')
    focusFirstError()
    return
  }
  saving.value = true
  try {
    const slug = slugField.value && values.value[slugField.value.key]
    if (slug && (await api.slugTaken(config.value.key, slug, props.id))) {
      fieldErrors.value = {
        [slugField.value.key]: [
          `Já existe um ${config.value.singular} com este slug. Mude o título.`,
        ],
      }
      notify('Esse slug já está em uso.', 'error')
      focusFirstError()
      return
    }
    // Publicado sem data: usa a data de agora (ordena o blog).
    const dateField = fields.value.find((f) => f.type === 'date')
    if (dateField && values.value.status === 'published' && !values.value[dateField.key]) {
      values.value[dateField.key] = new Date().toISOString()
    }

    const payload = payloadFrom(values.value)
    const name = capitalize(config.value.singular || config.value.label)
    if (isSingleton.value) {
      saved.value = await api.updateSingleton(config.value.key, payload)
      baseline.value = payload
      notify('Alterações salvas.')
    } else if (isNew.value) {
      if (config.value.ordered) payload.ordem = (await api.maxOrdem(config.value.key)) + 1
      const created = await api.createItem(config.value.key, payload)
      baseline.value = payloadFrom(values.value)
      saved.value = created
      // Salvou: volta para a lista da seção (o aviso continua visível lá).
      notify(`${name} salvo.`)
      router.push(`/deltaio/${config.value.route}`)
    } else {
      const changes = Object.fromEntries(
        Object.entries(payload).filter(([key, v]) => !same(v, baseline.value[key])),
      )
      if (Object.keys(changes).length) {
        saved.value = await api.updateItem(config.value.key, props.id, changes)
      }
      baseline.value = payload
      notify(`${name} salvo.`)
      router.push(`/deltaio/${config.value.route}`)
    }
  } catch (e) {
    if (e.field && (e.code === 'RECORD_NOT_UNIQUE' || e.code === 'FAILED_VALIDATION')) {
      const field = fields.value.find((f) => f.key === e.field)
      // Mensagem da regra do campo (uma entrada que nenhuma regra aceita devolve o texto).
      const rule = field?.type === 'slug' ? 'slug' : field?.rule
      const ruleText = rule ? RULES[rule]('x y') : null
      const message =
        e.code === 'RECORD_NOT_UNIQUE'
          ? `Já existe um ${config.value.singular} com este valor.`
          : typeof ruleText === 'string'
            ? ruleText
            : `Valor inválido em "${labelOf(e.field)}".`
      fieldErrors.value = { [e.field]: [message] }
      notify(`Não foi possível salvar: confira "${labelOf(e.field)}".`, 'error')
      focusFirstError()
    } else {
      notify(api.errorMessage(e), 'error')
    }
  } finally {
    saving.value = false
  }
}

async function remove() {
  const title = config.value.title(saved.value) || `${config.value.singular} #${props.id}`
  const ok = await confirmAction({
    title: `Excluir "${title}"?`,
    text: 'Isso não pode ser desfeito. Os arquivos enviados continuam guardados no servidor.',
    confirmText: 'Excluir',
    danger: true,
  })
  if (!ok) return
  saving.value = true
  try {
    await api.deleteItem(config.value.key, props.id)
    baseline.value = payloadFrom(values.value)
    notify(`${capitalize(config.value.singular)} excluído.`)
    router.push(`/deltaio/${config.value.route}`)
  } catch (e) {
    notify(api.errorMessage(e), 'error')
  } finally {
    saving.value = false
  }
}

const siteLink = computed(() => {
  if (isSingleton.value) return saved.value?.id ? config.value.siteUrl(saved.value) : null
  return saved.value?.status === 'published' ? config.value.siteUrl(saved.value) : null
})

// ---------------------------------------------------------------------------
// Alterações não salvas
// ---------------------------------------------------------------------------
onBeforeRouteLeave(async () => {
  if (!dirty.value) return true
  return confirmAction({
    title: 'Sair sem salvar?',
    text: 'As alterações feitas neste formulário serão perdidas.',
    confirmText: 'Sair sem salvar',
    danger: true,
  })
})
function beforeUnload(event) {
  if (dirty.value) event.preventDefault()
}
onMounted(() => window.addEventListener('beforeunload', beforeUnload))
onBeforeUnmount(() => window.removeEventListener('beforeunload', beforeUnload))

function onKeydown(event) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
    event.preventDefault()
    if (!saving.value && !loading.value) save()
  }
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="admin-form">
    <header class="form-head">
      <v-btn
        v-if="!isSingleton"
        icon="mdi-arrow-left"
        variant="text"
        :to="`/deltaio/${config.route}`"
        :aria-label="`Voltar para ${config.label}`"
      />
      <div class="form-head__title">
        <p class="form-head__crumb mono">&gt; {{ crumb }}</p>
        <h1>{{ heading }}<span class="cursor">_</span></h1>
      </div>
      <StatusChip v-if="hasStatus" :status="(!isNew && saved?.status) || values.status || 'draft'" />
      <div class="form-head__actions">
        <v-btn
          v-if="siteLink"
          variant="text"
          prepend-icon="mdi-open-in-new"
          :href="siteLink"
          target="_blank"
          class="text-none"
        >
          Ver no site
        </v-btn>
        <v-btn
          v-if="!isSingleton && !isNew"
          variant="text"
          color="error"
          prepend-icon="mdi-delete-outline"
          :disabled="saving || loading"
          @click="remove"
        >
          Excluir
        </v-btn>
      </div>
    </header>

    <v-alert v-if="loadError" type="error" variant="tonal" class="mb-4">
      {{ loadError }}
      <template #append>
        <v-btn variant="text" size="small" @click="load">Tentar de novo</v-btn>
      </template>
    </v-alert>

    <template v-if="loading">
      <v-skeleton-loader type="article, actions" class="form-skeleton" />
    </template>

    <v-form v-else-if="!loadError" ref="form" @submit.prevent="save">
      <section v-for="(block, b) in blocks" :key="b" class="form-card">
        <p v-if="block.title" class="form-card__title">
          <v-icon :icon="block.icon" size="20" /> {{ block.title }}
        </p>
        <v-row density="compact">
          <v-col
            v-for="field in block.items"
            :key="field.key || field.text"
            cols="12"
            v-bind="columns(field)"
          >
            <div v-if="field.type === 'split'" class="form-split">
              <div class="form-split__fields">
                <FormField
                  v-for="f in field.left"
                  :key="f.key"
                  v-model="values[f.key]"
                  :field="f"
                  :errors="fieldErrors[f.key]"
                  :options="relationOptions[f.collection] || []"
                />
              </div>
              <div v-if="field.cover" class="form-split__cell">
                <FormField
                  v-model="values[field.cover.key]"
                  class="form-split__cover"
                  :field="field.cover"
                  :errors="fieldErrors[field.cover.key]"
                />
              </div>
            </div>
            <v-alert v-else-if="field.type === 'notice'" type="info" variant="tonal" density="compact">
              {{ field.text }}
            </v-alert>
            <FormField
              v-else
              v-model="values[field.key]"
              :field="field"
              :errors="fieldErrors[field.key]"
              :options="relationOptions[field.collection] || []"
              :slug-locked="slugTouched"
            />
          </v-col>
        </v-row>
      </section>

      <div class="form-bar" :class="{ 'form-bar--dirty': dirty }" role="status">
        <v-progress-linear v-if="saving" indeterminate color="primary" absolute location="top" />
        <span v-if="dirty || !isNew" class="form-bar__state">
          <v-icon
            :icon="dirty ? 'mdi-circle-medium' : 'mdi-check'"
            :color="dirty ? 'warning' : 'success'"
          />
          {{ dirty ? 'Alterações não salvas' : 'Tudo salvo' }}
        </span>
        <v-select
          v-if="hasStatus"
          v-model="values.status"
          :items="statusOptions"
          label="Status"
          density="compact"
          variant="outlined"
          hide-details
          class="form-bar__status"
          title="Somente itens Publicado aparecem no site"
        />
        <v-btn
          type="submit"
          color="primary"
          variant="flat"
          prepend-icon="mdi-content-save-outline"
          class="text-none"
          :loading="saving"
          :disabled="!isNew && !dirty"
        >
          {{ isNew ? `Criar ${config.singular}` : 'Salvar' }}
        </v-btn>
      </div>
    </v-form>
  </div>
</template>

<style scoped>
.form-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin-bottom: 16px;
}

.form-head > .v-btn {
  color: var(--dx-text);
}

.form-head__title {
  flex: 1 1 200px;
  min-width: 0;
}

.form-head__crumb {
  margin: 0 0 6px;
  color: var(--dx-accent);
  font-size: 0.8rem;
}

.form-head h1 {
  margin: 0;
  color: var(--dx-text-strong);
  font-size: clamp(1.6rem, 3.2vw, 2.1rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.03em;
}

.form-head__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.form-head__actions .v-btn:not(.text-error) {
  color: var(--dx-text);
}

/* Blocos do formulário: seções com divisória fina no topo (sem cartões). */
.form-card {
  margin-bottom: 4px;
  padding: 14px 0 10px;
  border-top: 1px solid var(--dx-line);
}

.form-card__title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 16px;
  color: var(--dx-text-strong);
  font-size: 1.05rem;
  font-weight: 600;
}

.form-card__title .v-icon {
  color: var(--dx-accent);
}





@media (max-width: 599.98px) {
  .form-head {
    flex-wrap: wrap;
    gap: 4px 8px;
  }

  .form-head__title {
    flex: 1 1 0;
    min-width: 0;
  }

  .form-head__title h1 {
    overflow-wrap: anywhere;
  }

  .form-head__actions {
    flex: 1 1 100%;
    gap: 8px;
  }

  .form-head__actions .v-btn {
    flex: 1 1 0;
  }

  .form-bar {
    bottom: calc(8px + env(safe-area-inset-bottom, 0px));
    padding: 8px 8px 8px 14px;
  }

  .form-bar__state {
    min-width: 0;
    font-size: 0.85rem;
  }


}

.form-bar__status {
  flex: 0 0 160px;
  max-width: 160px;
  margin-left: auto;
}

/* Linha "campos + capa": duas metades no desktop, empilhadas no celular. */
.form-split {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px 20px;
}
.form-split__fields {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
/* A ajuda do último campo fica fora do fluxo: a coluna termina na borda da caixa do campo,
   e o cartão da capa (mesma altura da coluna) termina exatamente ali. */
@media (min-width: 960px) {
  .form-split__fields > :last-child :deep(.v-input) {
    position: relative;
  }
  .form-split__fields > :last-child :deep(.v-input__details) {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
  }
  .form-split {
    margin-bottom: 26px;
  }
}
@media (min-width: 960px) {
  .form-split {
    grid-template-columns: 1fr 1fr;
    align-items: stretch;
  }
  /* Cartão da capa com a mesma altura da coluna de campos. */
  /* O cart\u00e3o n\u00e3o define a altura da linha: ocupa exatamente a altura da coluna de campos. */
  .form-split__cell {
    position: relative;
    min-height: 0;
  }
  .form-split__cover {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
  }
  .form-split__cover :deep(.file-field__hint) {
    display: none;
  }
  .form-split__cover :deep(.file-field__body) {
    overflow: hidden;
  }
  .form-split__cover :deep(.file-field) {
    flex: 1 1 auto;
    align-items: center;
    gap: 12px;
    padding: 10px;
    min-height: 0;
    overflow: hidden;
  }
  /* Pr\u00e9via limitada pela altura do cart\u00e3o (16:10), nunca maior que metade dele. */
  .form-split__cover :deep(.file-field__preview) {
    flex: 0 1 auto;
    width: auto;
    height: 100%;
    max-width: 48%;
    max-height: 100%;
  }
  .form-split__cover :deep(.file-field) {
    align-items: stretch;
  }
  .form-split__cover :deep(.file-field__actions) {
    padding-top: 6px;
  }
}
@media (min-width: 960px) {
  .form-split__cover :deep(.file-field__help) {
    display: none;
  }
  .form-split__cover :deep(.file-field__body) {
    align-self: stretch;
  }
  .form-split__cover :deep(.file-field) {
    flex-wrap: nowrap;
  }
  .form-split__cover :deep(.file-field__preview) {
    flex: 0 0 55%;
    width: 55%;
  }
  .form-split__cover :deep(.file-field__body) {
    flex: 1 1 0;
    min-width: 0;
  }
}

.form-skeleton {
  border-radius: 14px;
  background: transparent;
}

.form-bar {
  position: sticky;
  bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
  padding: 10px 12px 10px 16px;
  overflow: hidden;
  border: 1px solid var(--dx-line-strong);
  border-radius: 12px;
  background: var(--dx-surface-bar);
  box-shadow: 0 12px 32px var(--dx-shadow);
  backdrop-filter: blur(10px);
}

.form-bar--dirty {
  border-color: rgba(247, 174, 58, 0.55);
}

.form-bar__state {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--dx-text);
  font-size: 0.88rem;
}
</style>
