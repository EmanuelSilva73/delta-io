import { useSiteContent } from '../composables/useSiteContent'

/**
 * Contatos e redes do site público.
 *
 * Vêm de "Sobre a Delta.io" no painel (/deltaio, Directus). O WhatsApp também pode ser
 * definido na variável de build VITE_WHATSAPP (só números: 55 + DDD + número), que tem
 * prioridade. Sem nada preenchido, os botões apontam para o formulário de contato.
 */
const { socialLinks, contactChannels } = useSiteContent()

const digits = (value) => String(value ?? '').replace(/\D/g, '')
const isPlaceholder = (value) => !value || /^\[.*\]$/.test(String(value).trim())

function channel(id) {
  const nome = (texto) =>
    String(texto ?? '')
      .toLowerCase()
      .replace(/[^a-z]/g, '')
  return contactChannels.value.find((item) => item.id === id || nome(item.label) === nome(id))
}

/** Número do WhatsApp no formato do wa.me (ex.: 5587999990000) ou '' se não houver. */
export function whatsappNumber() {
  const fromEnv = digits(import.meta.env.VITE_WHATSAPP)
  if (fromEnv.length >= 12 && fromEnv.length <= 13) return fromEnv
  const ch = channel('whatsapp')
  if (!ch || isPlaceholder(ch.value)) return ''
  let number = digits(ch.value)
  if (number.length === 10 || number.length === 11) number = '55' + number
  return number.length >= 12 && number.length <= 13 ? number : ''
}

/** Link do WhatsApp, com mensagem opcional; sem número, leva ao formulário de contato. */
export function whatsappHref(text = '') {
  const number = whatsappNumber()
  if (!number) return '/#contato'
  return `https://wa.me/${number}` + (text ? `?text=${encodeURIComponent(text)}` : '')
}

/** Link de e-mail de "Sobre a Delta.io"; sem e-mail, leva ao formulário de contato. */
export function emailHref() {
  const ch = channel('email')
  return ch && !isPlaceholder(ch.value) ? `mailto:${ch.value}` : '/#contato'
}

/** Valor de um canal (email, whatsapp, endereco) ou o texto padrão. */
export function contactValue(id, fallback = '') {
  const ch = channel(id)
  return ch && !isPlaceholder(ch.value) ? ch.value : fallback
}

/** Atributos do link de uma rede social (href, target, rel). Sem endereço, href="#". */
export function socialLink(label) {
  if (label === 'WhatsApp') {
    const number = whatsappNumber()
    return number
      ? { href: `https://wa.me/${number}`, target: '_blank', rel: 'noopener' }
      : { href: '#' }
  }
  const item = socialLinks.value.find((link) => link.label?.toLowerCase() === label.toLowerCase())
  const url = item?.url && item.url !== '#' ? item.url : ''
  return url ? { href: url, target: '_blank', rel: 'noopener' } : { href: '#' }
}

/** A rede tem endereço cadastrado? Redes sem endereço não aparecem no site. */
export function hasSocial(label) {
  return socialLink(label).href !== '#'
}

/** Alguma rede social cadastrada? */
export function hasAnySocial() {
  return ['Instagram', 'Facebook', 'LinkedIn', 'YouTube', 'WhatsApp'].some(hasSocial)
}
