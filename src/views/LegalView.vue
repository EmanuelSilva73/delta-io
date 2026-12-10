<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { legalInfo } from '../data/site'
import { legalPages } from '../data/legal'
import { useSiteContent } from '../composables/useSiteContent'
import { useCookieConsent } from '../composables/useCookieConsent'
import './listing.css'

// Páginas legais (LGPD). Textos em src/data/legal.js; dados do controlador em site.js
// (legalInfo). O e-mail, se não estiver em legalInfo, vem do contato cadastrado no Directus.
const props = defineProps({
  page: { type: String, required: true },
})

const { contactChannels } = useSiteContent()
const { openPreferences } = useCookieConsent()

const pages = legalPages({ company: legalInfo.company_name })
const content = computed(() => pages[props.page])

const email = computed(() => {
  if (legalInfo.email) return legalInfo.email
  const channel = contactChannels.value.find((item) => item.url?.startsWith('mailto:'))
  return channel ? channel.url.replace(/^mailto:/, '') : null
})

const controller = computed(() =>
  [
    { label: 'Controlador', value: legalInfo.legal_name || legalInfo.company_name },
    { label: 'CNPJ', value: legalInfo.cnpj },
    { label: 'Encarregado (DPO)', value: legalInfo.dpo_name },
  ].filter((item) => item.value),
)

const others = computed(() =>
  Object.entries(pages)
    .filter(([slug]) => slug !== props.page)
    .map(([slug, page]) => ({ to: `/${slug}`, label: page.title })),
)

watchEffect(() => {
  if (content.value) document.title = `${content.value.title} | Delta.io`
})
</script>

<template>
  <div v-if="content" class="list-page legal-page">
    <header class="page-header dot-grid">
      <div class="container">
        <nav class="breadcrumb mono" aria-label="Você está em">
          <RouterLink to="/">Início</RouterLink>
          <span class="breadcrumb-sep" aria-hidden="true">/</span>
          <span aria-current="page">{{ content.breadcrumb }}</span>
        </nav>
        <h1 class="page-title">{{ content.title }}<span class="cursor">_</span></h1>
        <p class="page-subtitle">{{ content.intro }}</p>
        <p class="legal-updated mono">Última atualização: {{ legalInfo.updated_at }}</p>
      </div>
    </header>

    <div class="container legal-body">
      <article class="legal-article">
        <section v-for="section in content.sections" :key="section.title" class="legal-section">
          <h2>{{ section.title }}</h2>

          <template v-for="(block, i) in section.blocks" :key="i">
            <p v-if="block.p">{{ block.p }}</p>

            <ul v-else-if="block.list" class="legal-list">
              <li v-for="item in block.list" :key="item">{{ item }}</li>
            </ul>

            <div v-else-if="block.table" class="legal-table-wrap">
              <table class="legal-table">
                <thead>
                  <tr>
                    <th v-for="head in block.table.head" :key="head" scope="col">{{ head }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, r) in block.table.rows" :key="r">
                    <td v-for="(cell, c) in row" :key="c" :class="{ mono: c === 0 && block.table.head.length > 2 }">
                      {{ cell }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <dl v-else-if="block.contact" class="legal-contact">
              <div v-for="item in controller" :key="item.label">
                <dt>{{ item.label }}</dt>
                <dd>{{ item.value }}</dd>
              </div>
              <div>
                <dt>Canal de privacidade</dt>
                <dd>
                  <a v-if="email" :href="`mailto:${email}`">{{ email }}</a>
                  <RouterLink v-else to="/#contato">Canais de contato</RouterLink>
                </dd>
              </div>
            </dl>

            <button
              v-else-if="block.cookieButton"
              type="button"
              class="legal-cookie-btn"
              @click="openPreferences"
            >
              <v-icon icon="mdi-cookie-cog-outline" size="18" />
              Abrir preferências de cookies
            </button>
          </template>
        </section>
      </article>

      <aside class="legal-aside">
        <p class="legal-aside-title mono">&gt; privacidade</p>
        <RouterLink v-for="link in others" :key="link.to" :to="link.to" class="text-link">
          {{ link.label }}
          <v-icon icon="mdi-arrow-right" size="16" />
        </RouterLink>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.legal-updated {
  margin: 20px 0 0;
  color: #8d959a;
  font-size: 0.85rem;
}

.legal-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px;
  align-items: start;
  gap: 48px;
  padding-top: 64px;
  padding-bottom: 112px;
}

.legal-article {
  padding: 48px;
  border: 1px solid var(--delta-border-light);
  border-radius: 20px;
  background: #ffffff;
}

.legal-section + .legal-section {
  margin-top: 40px;
  padding-top: 40px;
  border-top: 1px solid var(--delta-border-light);
}

.legal-section h2 {
  margin: 0 0 16px;
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.legal-section p {
  margin: 12px 0 0;
  color: var(--delta-text-muted);
  font-size: 1rem;
  line-height: 1.75;
}

.legal-list {
  margin: 12px 0 0;
  padding-left: 20px;
  color: var(--delta-text-muted);
  line-height: 1.7;
}

.legal-list li + li {
  margin-top: 8px;
}

.legal-list li::marker {
  color: var(--delta-teal);
}

.legal-table-wrap {
  margin-top: 16px;
  overflow-x: auto;
  border: 1px solid var(--delta-border-light);
  border-radius: 12px;
}

.legal-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92rem;
}

.legal-table th,
.legal-table td {
  padding: 12px 16px;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid var(--delta-border-light);
}

.legal-table th {
  background: var(--delta-light-bg);
  color: var(--delta-text);
  font-weight: 600;
  white-space: nowrap;
}

.legal-table td {
  color: var(--delta-text-muted);
  line-height: 1.55;
}

.legal-table td.mono {
  white-space: nowrap;
  font-size: 0.85rem;
}

.legal-table tr:last-child td {
  border-bottom: 0;
}

.legal-contact {
  display: grid;
  gap: 12px;
  margin: 16px 0 0;
  padding: 20px 24px;
  border-left: 3px solid var(--delta-cyan);
  border-radius: 8px;
  background: var(--delta-light-bg);
}

.legal-contact div {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
}

.legal-contact dt {
  min-width: 170px;
  color: var(--delta-text);
  font-weight: 600;
}

.legal-contact dd {
  margin: 0;
  color: var(--delta-text-muted);
}

.legal-contact a {
  color: var(--delta-teal);
  font-weight: 600;
}

.legal-cookie-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  margin-top: 16px;
  padding: 0 18px;
  border: 0;
  border-radius: 6px;
  background: #000000;
  color: #ffffff;
  font-family: var(--font-sans);
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.2s ease;
}

.legal-cookie-btn:hover,
.legal-cookie-btn:focus-visible {
  color: var(--delta-cyan);
}

.legal-cookie-btn .v-icon {
  color: var(--delta-cyan);
}

.legal-aside {
  position: sticky;
  top: calc(var(--navbar-height) + 32px);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.legal-aside-title {
  margin: 0 0 4px;
  color: var(--delta-teal);
  font-size: 0.85rem;
}

@media (max-width: 960px) {
  .legal-body {
    grid-template-columns: 1fr;
    padding-top: 40px;
  }

  .legal-aside {
    position: static;
    order: 2;
  }

  .legal-article {
    padding: 28px 22px;
  }
}
</style>
