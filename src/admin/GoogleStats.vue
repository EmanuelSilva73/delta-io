<script setup>
/**
 * Google no Início: visitas por dia (7/28 dias), páginas mais vistas e busca no Google (Search Console).
 * Os dados vêm do endpoint /delta-analytics do Directus (credenciais só no servidor).
 */
import { computed, onMounted, ref, watch } from 'vue'
import { VBtn, VBtnToggle, VIcon, VSkeletonLoader } from 'vuetify/components'
import { errorMessage, request } from './api'
import AreaChart from './AreaChart.vue'

const loading = ref(true)
const error = ref('')
const overview = ref(null)
const search = ref(null)
const days = ref(7)

const get = (path) => request('GET', `/delta-analytics/${path}`)
const configured = computed(() => overview.value?.configured !== false || search.value?.configured !== false)
const gaOn = computed(() => overview.value?.configured === true)
const gscOn = computed(() => search.value?.configured === true)

async function loadOverview() {
  try {
    overview.value = await get(`overview?days=${days.value}`)
  } catch (e) {
    error.value = errorMessage(e)
  }
}

onMounted(async () => {
  try {
    const [ov, sc] = await Promise.allSettled([get(`overview?days=${days.value}`), get('search?days=28')])
    overview.value = ov.value ?? null
    search.value = sc.value ?? null
    const failed = [ov, sc].find((r) => r.status === 'rejected')
    if (failed) error.value = errorMessage(failed.reason)
  } finally {
    loading.value = false
  }
})
watch(days, () => gaOn.value && loadOverview())

const fmt = new Intl.NumberFormat('pt-BR')
const n = (v) => fmt.format(Math.round(v || 0))
const pct = (v) => `${(100 * (v || 0)).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`
const pos = (v) => (v || 0).toLocaleString('pt-BR', { maximumFractionDigits: 1 })

const ACCENT = '#01b9e0'
const gaDates = computed(() => (overview.value?.series ?? []).map((d) => d.date))
const gaSeries = computed(() => {
  const s = overview.value?.series ?? []
  return [
    { label: 'Usuários', color: ACCENT, values: s.map((d) => d.users) },
    { label: 'Visualizações', color: '#8b7cf6', dashed: true, values: s.map((d) => d.views) },
  ]
})
const scDates = computed(() => (search.value?.series ?? []).map((d) => d.date))
const scSeries = computed(() => {
  const s = search.value?.series ?? []
  return [
    { label: 'Cliques', color: ACCENT, values: s.map((d) => d.clicks) },
    { label: 'Impressões', color: '#8b7cf6', dashed: true, values: s.map((d) => d.impressions) },
  ]
})
</script>

<template>
  <section class="gg" aria-labelledby="gg-title">
    <h2 id="gg-title" class="gg__title">Google Analytics e Search Console</h2>

    <v-skeleton-loader v-if="loading" type="list-item-two-line" class="gg__card gg__skeleton" />

    <div v-else-if="!configured" class="gg__card gg__off">
      <v-icon icon="mdi-google-analytics" size="22" />
      <p class="mono"><span class="gg__tag">Google</span> não conectado</p>
    </div>

    <template v-else>
      <p v-if="error" class="gg__error">{{ error }}</p>
      <div class="gg__grid">

        <!-- Visitas -->
        <article v-if="gaOn && overview?.configured" class="gg__card gg__card--wide">
          <header class="gg__head">
            <h3 class="gg__tag mono">Visitas</h3>
            <v-btn-toggle v-model="days" mandatory density="compact" class="admin-segmented">
              <v-btn :value="7" size="small" class="text-none">7 dias</v-btn>
              <v-btn :value="28" size="small" class="text-none">28 dias</v-btn>
            </v-btn-toggle>
          </header>
          <div class="gg__totals">
            <span><b>{{ n(overview.totals.users) }}</b> usuários</span>
            <span><b>{{ n(overview.totals.sessions) }}</b> sessões</span>
            <span><b>{{ n(overview.totals.views) }}</b> visualizações</span>
          </div>
          <AreaChart :dates="gaDates" :series="gaSeries" empty-text="Sem visitas no período" />
          <ul v-if="overview.pages?.length" class="gg__list">
            <li v-for="p in overview.pages" :key="p.page"><span>{{ p.page }}</span><b>{{ n(p.views) }}</b></li>
          </ul>
        </article>

        <!-- Busca no Google -->
        <article v-if="gscOn" class="gg__card gg__card--wide">
          <header class="gg__head"><h3 class="gg__tag mono">Busca no Google <small>· {{ search.days }} dias</small></h3></header>
          <div class="gg__totals">
            <span><b>{{ n(search.totals.clicks) }}</b> cliques</span>
            <span><b>{{ n(search.totals.impressions) }}</b> impressões</span>
            <span><b>{{ pct(search.totals.ctr) }}</b> CTR</span>
            <span><b>{{ pos(search.totals.position) }}</b> posição</span>
          </div>
          <AreaChart :dates="scDates" :series="scSeries" empty-text="Sem dados de busca ainda" />
          <ul v-if="search.queries?.length" class="gg__list">
            <li v-for="q in search.queries" :key="q.query"><span>{{ q.query }}</span><b>{{ n(q.clicks) }}</b></li>
          </ul>
        </article>

        <div v-if="!gaOn" class="gg__card gg__off"><v-icon icon="mdi-google-analytics" size="20" /><p class="mono">Analytics não conectado</p></div>
        <div v-if="!gscOn" class="gg__card gg__off"><v-icon icon="mdi-google" size="20" /><p class="mono">Search Console não conectado</p></div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.gg {
  margin-top: 32px;
  padding-top: 28px;
  border-top: 1px solid var(--dx-line);
}
.gg__title {
  margin: 0 0 14px;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--dx-text);
}

.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

.gg__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 20px;
}

.gg__card {
  min-width: 0;
  padding: 16px 18px;
  border: 1px solid var(--dx-line);
  border-radius: 14px;
  background: var(--dx-field-bg);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18), 0 1px 2px rgba(0, 0, 0, 0.12);
}

.gg__off {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--dx-text-muted);
}

.gg__off p { margin: 0; font-size: 0.85rem; }

.gg__tag {
  margin: 0;
  color: #01b9e0;
  font-size: 0.85rem;
  font-weight: 500;
}

.gg__tag small { color: var(--dx-text-soft); }

.gg__head {
  min-height: 42px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.gg__big {
  margin: 6px 0 0;
  color: var(--dx-text-strong);
  font-size: 2.4rem;
  font-weight: 700;
  line-height: 1;
}

.gg__sub { margin: 4px 0 0; color: var(--dx-text-muted); font-size: 0.78rem; }

.gg__totals {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  margin: 10px 0;
  color: var(--dx-text-muted);
  font-size: 0.82rem;
}

.gg__totals { gap: 12px 28px; margin: 14px 0; }
.gg__totals span { display: flex; flex-direction: column; gap: 6px; color: var(--dx-text-muted); font-size: 0.82rem; font-weight: 500; }
.gg__totals b { order: 0; color: var(--dx-text-strong); font-size: 2rem; font-weight: 600; line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
@media (max-width: 600px) { .gg__totals b { font-size: 1.6rem; } }

.gg__bars {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 56px;
  margin-bottom: 8px;
}

.gg__bars span {
  flex: 1 1 0;
  min-width: 2px;
  border-radius: 3px 3px 0 0;
  background: rgba(1, 185, 224, 0.75);
}

.gg__list {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}

.gg__list li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 5px 0;
  border-top: 1px solid var(--dx-line);
  font-size: 0.84rem;
}

.gg__list span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dx-text-hi); }
.gg__list b { color: var(--dx-text-strong); font-weight: 600; }

.gg__error { margin: 0 0 8px; color: rgb(var(--v-theme-error)); font-size: 0.85rem; }
.gg__skeleton { background: var(--dx-field-bg); }

@media (max-width: 1179.98px) {
  .gg__grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  
}

@media (max-width: 639.98px) {
  .gg__grid { grid-template-columns: 1fr; gap: 12px; }
  .gg__card { padding: 12px; }
  .gg__card--wide:last-of-type { grid-column: auto; }
  .gg__big { font-size: 2rem; }
}

/* Totais em bloco elevado, com o azul do item ativo do menu lateral (#01b9e0). */
.gg__totals {
  margin: 14px 0 16px;
  padding: 14px 16px;
  border: 1px solid rgba(1, 185, 224, 0.22);
  border-left: 3px solid #01b9e0;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(1, 185, 224, 0.12), rgba(1, 185, 224, 0.05));
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.04);
  position: relative;
}
.gg__totals::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -9px;
  height: 1px;
  background: var(--dx-line);
}
.gg__totals span { color: #01b9e0; }
@media (max-width: 639.98px) {
  .gg__totals { padding: 12px; gap: 10px 20px; }
}
</style>