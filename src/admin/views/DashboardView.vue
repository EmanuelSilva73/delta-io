<script setup>
import { computed, onMounted, ref } from 'vue'
import { VAlert, VSkeletonLoader } from 'vuetify/components'
import CajuinaModelos from '../CajuinaModelos.vue'
import GoogleStats from '../GoogleStats.vue'
import { COLLECTIONS, STATUS, byKey } from '../schema'
import { countByStatus, errorMessage } from '../api'
import { session } from '../session'

const lists = COLLECTIONS.filter((c) => !c.singleton)

const counts = ref({})
const loading = ref(true)
const error = ref('')

// Primeiro nome de /users/me; sem nome cadastrado, saudação genérica.
const firstName = computed(() => session.user?.first_name?.trim().split(/\s+/)[0] || '')



onMounted(async () => {
  try {
    const [countList] = await Promise.all([
      Promise.all(lists.map((c) => countByStatus(c.key))),
    ])
    counts.value = Object.fromEntries(lists.map((c, i) => [c.key, countList[i]]))
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    loading.value = false
  }
})

// Ordem do bloco de números: artigos primeiro (o que mais muda), depois o resto.
const stats = computed(() =>
  ['posts', 'projetos', 'clientes', 'depoimentos'].map((key) => {
    const c = byKey[key]
    const n = counts.value[key] || { total: 0, published: 0, draft: 0, archived: 0 }
    const parts = ['published', 'draft', 'archived']
      .filter((s) => s !== 'archived' || n.archived)
      .map((s) => ({
        status: s,
        text: `${n[s]} ${STATUS[s].label.toLowerCase()}${n[s] === 1 ? '' : 's'}`,
      }))
    return { key, label: c.plural, route: c.route, total: n.total, parts }
  }),
)


</script>

<template>
  <section class="hero" aria-labelledby="dash-title">
    <div class="hero__text">
      <h1 id="dash-title" class="hero__title">
        {{ firstName ? `Olá, ${firstName}` : 'Olá!' }}<span class="cursor cursor--blink">_</span>
      </h1>
      <p class="hero__sub">Acompanhe por aqui os principais números e o desempenho do site.</p>
    </div>

    <CajuinaModelos class="hero__mascot" :size="180" />

  </section>

  <v-alert v-if="error" type="error" variant="tonal" class="mb-6">{{ error }}</v-alert>

  <section class="block" aria-labelledby="stats-title">
    <h2 id="stats-title" class="section-title">Dashboard</h2>
    <div class="stats card-grid card-grid--compact card-grid--panel">
      <router-link
        v-for="s in stats"
        :key="s.key"
        :to="`/deltaio/${s.route}`"
        class="stat"
        :aria-label="`${s.label}: ${s.total}. Abrir lista`"
      >
        <span class="stat__label">{{ s.label }}</span>
        <span class="stat__value">
          <v-skeleton-loader v-if="loading" type="text" width="48" class="stat__skeleton" />
          <template v-else>{{ s.total }}</template>
        </span>
        <span v-if="!loading" class="stat__parts">
          <span v-for="p in s.parts" :key="p.status" :class="`stat__part stat__part--${p.status}`">
            {{ p.text }}
          </span>
        </span>
      </router-link>

    </div>
  </section>

  <GoogleStats class="block" />
</template>

<style scoped>
.hero__sub {
  margin: 8px 0 0;
  color: var(--dx-text-soft);
  font-size: 0.95rem;
}

.section-title {
  margin: 0 0 14px;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--dx-text);
}

.tag {
  margin: 0 0 10px;
  color: var(--dx-accent);
  font-size: 0.8rem;
}

/* Boas-vindas: texto, Cajuína e atalhos direto no fundo (sem cartão). */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas:
    'text mascot'
    'actions mascot';
  align-items: end;
  gap: 4px 24px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--dx-line);
}

.hero__text {
  grid-area: text;
  align-self: center;
}

.hero__title {
  margin: 0;
  color: var(--dx-text-strong);
  font-size: clamp(2rem, 4.4vw, 3rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.035em;
}

.hero__lead {
  max-width: 520px;
  margin: 14px 0 0;
  color: var(--dx-text-muted);
  font-size: 1rem;
  line-height: 1.6;
}

.hero__lead strong {
  color: var(--dx-text-hi);
}

.hero__mascot {
  grid-area: mascot;
  margin-bottom: -28px;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  grid-area: actions;
  margin-top: 22px;
}

.hero__action:not(.bg-primary) {
  color: var(--dx-text);
}

.block {
  margin-top: 40px;
}

.block__title {
  margin: 0 0 14px;
  color: var(--dx-text-soft);
  font-size: 0.8rem;
  font-weight: 500;
}

/* Números: uma faixa com divisórias finas. */
.stats {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  border-top: 1px solid var(--dx-line);
  border-bottom: 1px solid var(--dx-line);
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 20px 20px 22px;
  border-left: 1px solid var(--dx-line);
  color: inherit;
  text-decoration: none;
  transition: background 0.2s ease;
}

.stat:first-child {
  padding-left: 0;
  border-left: 0;
}

a.stat:hover {
  background: linear-gradient(180deg, var(--dx-hover), transparent);
}

a.stat:focus-visible {
  outline: 2px solid var(--dx-accent);
  outline-offset: -2px;
}

.stat__label {
  color: #01b9e0; /* mesmo azul do item ativo do menu (AdminLayout .v-list-item--active) */
  font-size: 0.82rem;
  font-weight: 500;
  text-transform: capitalize;
}

.stat--date .stat__label {
  text-transform: none;
}

.stat__value {
  color: var(--dx-text-strong);
  font-size: 2.4rem;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}

.stat__value--muted {
  color: var(--dx-text-soft);
}

.stat--date .stat__value {
  font-size: 1.7rem;
  text-transform: lowercase;
}

.stat__skeleton {
  background: transparent;
}

.stat__parts {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 10px;
  color: var(--dx-text-muted);
  font-size: 0.78rem;
}

.stat__part::before {
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: 5px;
  border-radius: 50%;
  background: var(--dx-text-muted);
  vertical-align: 1px;
  content: '';
}

.stat__part--published::before {
  background: var(--dx-accent);
}

.stat__part--archived::before {
  background: var(--dx-text-soft);
}

.stat__link {
  overflow: hidden;
  color: var(--dx-link);
  font-size: 0.82rem;
  text-decoration: none;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stat__link:hover {
  text-decoration: underline;
}


@media (max-width: 960px) {
  .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .stat,
  .stat:first-child {
    padding: 18px 16px 18px 0;
    border-left: 0;
  }

  .stat:nth-child(even) {
    padding-left: 16px;
    border-left: 1px solid var(--dx-line);
  }

  .stat:nth-child(n + 3) {
    border-top: 1px solid var(--dx-line);
  }

  .stat--date {
    grid-column: 1 / -1;
    padding-left: 0 !important;
    border-left: 0 !important;
  }
}

@media (max-width: 600px) {
  .hero {
    grid-template-columns: minmax(0, 1fr) 104px;
    grid-template-areas:
      'text mascot'
      'actions actions';
    gap: 4px 8px;
    padding-bottom: 22px;
  }

  .hero__mascot {
    --cajuina-size: 104px !important;
    align-self: start;
    margin-bottom: 0;
  }

  .hero__lead {
    font-size: 0.92rem;
  }

  .hero__actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin-top: 18px;
  }

  .hero__action {
    justify-content: flex-start;
    min-height: 44px;
    padding: 0 12px !important;
    border-radius: 12px;
  }

  .hero__action:not(.bg-primary) {
    background: var(--dx-field-bg);
    box-shadow: 0 0 0 1px var(--dx-field-border);
  }

  .hero__action :deep(.v-btn__content) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .stat__value {
    font-size: 2rem;
  }

  .row {
    flex-wrap: wrap;
  }

  .row__main {
    flex-basis: 100%;
  }

  .row__status {
    margin-left: 32px;
  }

  .row__when {
    min-width: 0;
    width: auto;
    margin-left: auto;
    text-align: left;
  }
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.hero {
  grid-template-areas: 'text mascot' !important;
  align-items: end;
  padding-bottom: 0;
}

.hero__mascot {
  margin-bottom: -1px !important;
}

.hero ~ .block:first-of-type,
.block {
  margin-top: 20px;
}

/* Números em cards com elevação, na grade 4/3/2/1 do painel (card-grid.css). */
.stats.card-grid {
  grid-template-columns: repeat(var(--card-cols), minmax(0, 1fr)) !important;
  border: 0;
}

.stats.card-grid .stat {
  padding: 16px !important;
  border: 1px solid var(--dx-line) !important;
  border-radius: 14px;
  background: var(--dx-field-bg);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18), 0 1px 2px rgba(0, 0, 0, 0.12);
  grid-column: auto !important;
  transition: box-shadow 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
}

.stats.card-grid a.stat:hover {
  background: var(--dx-field-bg);
  border-color: rgba(1, 185, 224, 0.5) !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(1, 185, 224, 0.25);
  transform: translateY(-2px);
}

/* Celular: Cajuína proporcionalmente menor (180px no desktop). */
@media (max-width: 600px) {
  .hero .hero__mascot {
    width: 101px !important;
    height: 120px !important;
  }
}

/* Celular: os 4 números num único card, lado a lado, com divisórias finas. */
@media (max-width: 639.98px) {
  .stats.card-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 0;
    overflow: hidden;
    border: 1px solid var(--dx-line) !important;
    border-radius: 14px;
    background: var(--dx-field-bg);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18), 0 1px 2px rgba(0, 0, 0, 0.12);
  }

  .stats.card-grid .stat {
    align-items: center;
    min-width: 0;
    padding: 12px 4px !important;
    border: 0 !important;
    border-left: 1px solid var(--dx-line) !important;
    border-radius: 0;
    box-shadow: none;
    text-align: center;
  }

  .stats.card-grid .stat:first-child {
    border-left: 0 !important;
  }

  .stats.card-grid a.stat:hover {
    border-color: var(--dx-line) !important;
    background: var(--dx-hover);
    box-shadow: none;
    transform: none;
  }

  .stats.card-grid .stat__label {
    overflow: hidden;
    max-width: 100%;
    font-size: 0.72rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .stats.card-grid .stat__value {
    font-size: 1.6rem;
  }

  .stats.card-grid .stat__parts {
    display: none;
  }
}
@media (max-width: 379.98px) {
  .stats.card-grid .stat {
    padding: 12px 2px !important;
  }

  .stats.card-grid .stat__label {
    font-size: 0.64rem;
    letter-spacing: 0;
  }
}
</style>
