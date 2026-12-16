<script setup>
import { RouterLink } from 'vue-router'
import AppLogo from './AppLogo.vue'
import { footer, site, solutions } from '../data/site'
import { useSectionHref } from '../composables/useSectionHref'
import { useSiteContent } from '../composables/useSiteContent'
import { useCookieConsent } from '../composables/useCookieConsent'

// Rodapé: marca, mapa do site, soluções, privacidade (LGPD) e contato.
// Textos fixos em site.js (footer); contato e redes: Directus ou site.js.
const sectionHref = useSectionHref()
const { contactChannels, socialLinks } = useSiteContent()
const { openPreferences } = useCookieConsent()

const external = (url) => /^https?:\/\//i.test(url)
const linkAttrs = (url) =>
  external(url) ? { href: url, target: '_blank', rel: 'noopener noreferrer' } : { href: url }

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <AppLogo :size="28" alternate />
          <p class="footer-description">{{ footer.description }}</p>

          <ul class="footer-socials" aria-label="Redes sociais">
            <li v-for="social in socialLinks" :key="social.id">
              <a v-bind="linkAttrs(social.url)" class="footer-social" :aria-label="social.label">
                <v-icon :icon="social.icon" size="18" />
              </a>
            </li>
          </ul>
        </div>

        <nav class="footer-col" :aria-label="footer.sitemap_title">
          <h2 class="footer-title mono">{{ footer.sitemap_title }}</h2>
          <ul>
            <li v-for="link in footer.sitemap" :key="link.id">
              <a :href="sectionHref(link.href)">{{ link.label }}</a>
            </li>
          </ul>
        </nav>

        <nav class="footer-col" :aria-label="footer.solutions_title">
          <h2 class="footer-title mono">{{ footer.solutions_title }}</h2>
          <ul>
            <li v-for="item in solutions" :key="item.id">
              <RouterLink :to="`/solucoes/${item.slug}`">{{ item.title }}</RouterLink>
            </li>
          </ul>
        </nav>

        <nav class="footer-col" :aria-label="footer.legal_title">
          <h2 class="footer-title mono">{{ footer.legal_title }}</h2>
          <ul>
            <li v-for="link in footer.legal" :key="link.id">
              <RouterLink :to="link.to">{{ link.label }}</RouterLink>
            </li>
            <li>
              <button type="button" class="footer-linkbtn" @click="openPreferences">
                {{ footer.cookie_settings_label }}
              </button>
            </li>
          </ul>
        </nav>

        <div class="footer-col">
          <h2 class="footer-title mono">{{ footer.contact_title }}</h2>
          <ul class="footer-contact">
            <li v-for="channel in contactChannels" :key="channel.id">
              <v-icon :icon="channel.icon" size="16" />
              <a v-if="channel.url" v-bind="linkAttrs(channel.url)">{{ channel.value }}</a>
              <span v-else>{{ channel.value }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copy">{{ site.copyright }}</p>
        <button type="button" class="footer-top mono" @click="scrollTop">
          voltar ao topo
          <v-icon icon="mdi-arrow-up" size="16" />
        </button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #000000;
  color: #ffffff;
}

.footer-grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) repeat(3, minmax(0, 1fr)) minmax(0, 1.4fr);
  gap: 40px;
  padding-top: 64px;
  padding-bottom: 48px;
  border-top: 1px solid var(--delta-border);
}

.footer-description {
  max-width: 320px;
  margin: 20px 0 0;
  color: #a9b0b5;
  font-size: 0.92rem;
  line-height: 1.65;
}

.footer-socials {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}

.footer-social {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 1px solid #2c3337;
  border-radius: 6px;
  color: #c3c9cd;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}

.footer-social:hover,
.footer-social:focus-visible {
  border-color: var(--delta-cyan);
  color: var(--delta-cyan);
}

.footer-title {
  margin: 0 0 18px;
  color: var(--delta-cyan);
  font-size: 0.82rem;
  font-weight: 500;
  text-transform: lowercase;
}

.footer-col ul {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer-col a,
.footer-linkbtn {
  color: #b9c0c4;
  font-size: 0.9rem;
  line-height: 1.4;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-linkbtn {
  padding: 0;
  font-family: var(--font-sans);
  text-align: left;
  background: none;
  border: 0;
  cursor: pointer;
}

.footer-col a:hover,
.footer-col a:focus-visible,
.footer-linkbtn:hover,
.footer-linkbtn:focus-visible {
  color: var(--delta-cyan);
}

.footer-contact li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #b9c0c4;
  font-size: 0.9rem;
  word-break: break-word;
}

.footer-contact .v-icon {
  margin-top: 2px;
  color: var(--delta-cyan);
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 24px 0 32px;
  border-top: 1px solid var(--delta-border);
}

.footer-copy {
  margin: 0;
  color: #8d959a;
  font-size: 0.85rem;
}

.footer-top {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  color: #8d959a;
  font-size: 0.8rem;
  background: none;
  border: 0;
  cursor: pointer;
  transition: color 0.2s ease;
}

.footer-top:hover,
.footer-top:focus-visible {
  color: var(--delta-cyan);
}

@media (max-width: 1080px) {
  .footer-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 600px) {
  .footer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px 24px;
    padding-top: 48px;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
