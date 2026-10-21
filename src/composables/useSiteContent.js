import { computed, shallowRef } from 'vue'
import * as staticContent from '../data/site'
import { cmsEnabled, fetchSingleton } from '../services/content'
import { filled, mapContactChannels, mapSocialLinks } from '../services/cmsMappers'

/**
 * Contato editável no Directus (singleton "Sobre a Delta.io"): e-mail, WhatsApp, endereço
 * e redes sociais. Sem o Directus (ou com o campo vazio) valem os de `src/data/site.js`.
 * Logo, mascote, botão do topo, copyright e SEO são fixos no código (`site`/`mascot` de
 * site.js). Carregado uma vez (antes de montar o app, ver main.js).
 */
const DEFAULTS = {
  socialLinks: staticContent.socialLinks,
  contact: staticContent.contact,
  contactChannels: staticContent.contactChannels,
}

const content = shallowRef(DEFAULTS)
let loading = null

function merge(brand) {
  const d = DEFAULTS
  if (!brand) return d
  const email = filled(brand.email)
  return {
    socialLinks: mapSocialLinks(brand) ?? d.socialLinks,
    contactChannels: mapContactChannels(brand) ?? d.contactChannels,
    // Botão do bloco Contato: texto fixo; com e-mail cadastrado, abre um e-mail para ele.
    contact: email
      ? { ...d.contact, primary_button: { ...d.contact.primary_button, href: `mailto:${email}` } }
      : d.contact,
  }
}

/** Busca o singleton "Sobre a Delta.io" no Directus (uma vez por sessão). */
export function loadSiteContent() {
  if (!cmsEnabled) return Promise.resolve(content.value)
  if (!loading) {
    loading = fetchSingleton('delta_io')
      .catch((error) => {
        console.warn('[cms] usando conteúdo estático para "delta_io":', error)
        return null
      })
      .then((brand) => {
        content.value = merge(brand)
        return content.value
      })
  }
  return loading
}

/**
 * Partes do conteúdo como refs somente leitura
 * (ex.: `const { contact } = useSiteContent()`; no template, `contact.title_lines`).
 */
export function useSiteContent() {
  return Object.fromEntries(
    Object.keys(DEFAULTS).map((key) => [key, computed(() => content.value[key])]),
  )
}
