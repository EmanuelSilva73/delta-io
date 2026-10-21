/**
 * Converte os itens do Directus para o mesmo formato dos dados estáticos de
 * `src/data/site.js`, para que as seções funcionem com ou sem CMS.
 *
 * Coleções (posts, projetos, clientes, depoimentos) trocam a lista inteira quando há
 * itens publicados. O singleton "Sobre a Delta.io" é mesclado campo a campo: campo
 * vazio mantém o conteúdo estático.
 */
import { imageUrl } from './content'
import { gerarResumo } from '../utils/resumo'

const POST_ILLUSTRATIONS = ['network', 'layers', 'flow', 'shield', 'building', 'terminal']

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'America/Sao_Paulo',
})

export function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : dateFormatter.format(date)
}

export function toList(value) {
  if (Array.isArray(value)) return value.filter(Boolean)
  if (typeof value === 'string' && value.trim()) {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  }
  return []
}

/** Texto preenchido no CMS (sem espaços nas pontas) ou `null` se vazio. */
export function filled(value) {
  if (typeof value !== 'string') return null
  const text = value.trim()
  return text === '' ? null : text
}

export function mapPost(item, index = 0) {
  const tags = toList(item.tags)
  return {
    id: item.id,
    slug: item.slug,
    illustration: POST_ILLUSTRATIONS[index % POST_ILLUSTRATIONS.length],
    image: imageUrl(item.imagem_capa, 'blog-capa'),
    category: filled(item.categoria) ?? tags[0] ?? '',
    tags,
    title: item.titulo,
    excerpt: gerarResumo(item.conteudo),
    date: formatDate(item.data_publicacao || item.date_created),
    url: item.slug ? `/blog/${item.slug}` : null,
    internal: Boolean(item.slug),
  }
}

export const mapPosts = (items) => items.map(mapPost)

export function mapProjeto(item) {
  const cliente = item.cliente && typeof item.cliente === 'object' ? item.cliente : null
  return {
    id: item.id,
    slug: item.slug,
    type: null,
    category: filled(item.categoria) ?? '',
    title: item.titulo,
    meta: cliente?.nome ? `Cliente: ${cliente.nome}` : '',
    client_name: cliente?.nome ?? '',
    client_logo: imageUrl(cliente?.logo, 'logo-cliente'),
    description: item.descricao ?? '',
    highlights: toList(item.tecnologias),
    technologies: toList(item.tecnologias),
    dor_cliente: item.dor_cliente ?? '',
    proposta: item.proposta ?? '',
    solucao_entregue: item.solucao_entregue ?? '',
    content: item.conteudo ?? '',
    image: imageUrl(item.imagem, 'projeto'),
    external_link: item.link || null,
    url: item.slug ? `/projetos/${item.slug}` : item.link || null,
    internal: Boolean(item.slug),
  }
}

export const mapProjetos = (items) => items.map(mapProjeto)

/**
 * Logos dos clientes publicados que têm logo cadastrado (os sem logo ficam de fora).
 * `logo` é o id do arquivo, servido pelo preset `logo-cliente` (até 320 × 112, WebP).
 */
export function mapClientLogos(items) {
  return items
    .map((item) => ({
      id: item.id,
      name: item.nome,
      logo: imageUrl(item.logo, 'logo-cliente'),
      url: item.site || null,
    }))
    .filter((client) => client.logo)
}

/** Depoimentos publicados; sem nome do autor, usa o nome (e o segmento) do cliente. */
export function mapDepoimentos(items) {
  const withQuote = items.filter((item) => filled(item.texto))
  if (withQuote.length === 0) return null
  return withQuote.map((item) => {
    const cliente = item.cliente && typeof item.cliente === 'object' ? item.cliente : null
    return {
      id: item.id,
      featured: Boolean(item.destaque),
      quote: item.texto.trim(),
      author_name: filled(item.autor_nome) ?? cliente?.nome ?? '',
      author_role: filled(item.autor_cargo) ?? cliente?.segmento ?? '',
      avatar: imageUrl(item.foto, 'avatar'),
    }
  })
}

// ---------------------------------------------------------------------------
// Singleton "Sobre a Delta.io" (só Contato; marca, mascote e SEO são fixos no site.js)
// ---------------------------------------------------------------------------

const SOCIAL = {
  linkedin: { label: 'LinkedIn', icon: 'mdi-briefcase-outline' },
  instagram: { label: 'Instagram', icon: 'mdi-camera-outline' },
  x: { label: 'X', icon: 'mdi-at' },
  github: { label: 'GitHub', icon: 'mdi-source-branch' },
  youtube: { label: 'YouTube', icon: 'mdi-play-circle-outline' },
  facebook: { label: 'Facebook', icon: 'mdi-thumb-up-outline' },
}

/** Sobre a Delta.io > Contato > Redes sociais (lista); vazia mantém as do site. */
export function mapSocialLinks(row) {
  const list = Array.isArray(row.redes_sociais) ? row.redes_sociais : []
  const links = list
    .filter((item) => SOCIAL[item?.rede] && filled(item.url))
    .map((item, index) => ({ id: index + 1, ...SOCIAL[item.rede], url: item.url.trim() }))
  return links.length ? links : null
}

/** "https://instagram.com/delta.io/" -> "@delta.io" */
function handleFromUrl(url) {
  const handle = url
    .replace(/^https?:\/\/[^/]+\/?/i, '')
    .split(/[/?#]/)[0]
    .replace(/^@/, '')
  return handle ? `@${handle}` : url
}

/**
 * Canais do bloco Contato a partir de Sobre a Delta.io > Contato. Sem e-mail,
 * WhatsApp nem endereço preenchidos, mantém os canais do site.
 */
export function mapContactChannels(row) {
  const email = filled(row.email)
  const whatsapp = filled(row.whatsapp)
  const address = filled(row.endereco)
  if (!email && !whatsapp && !address) return null

  const channels = []
  if (email) {
    channels.push({
      id: 'email',
      icon: 'mdi-email-outline',
      label: 'E-mail',
      value: email,
      url: `mailto:${email}`,
    })
  }
  if (whatsapp) {
    const digits = whatsapp.replace(/\D/g, '')
    channels.push({
      id: 'whatsapp',
      icon: 'mdi-message-outline',
      label: 'WhatsApp',
      value: whatsapp,
      url: digits ? `https://wa.me/${digits}` : null,
    })
  }
  const instagram = (Array.isArray(row.redes_sociais) ? row.redes_sociais : []).find(
    (item) => item?.rede === 'instagram' && filled(item.url),
  )
  if (instagram) {
    const url = instagram.url.trim()
    channels.push({
      id: 'instagram',
      icon: 'mdi-at',
      label: 'Instagram',
      value: handleFromUrl(url),
      url,
    })
  }
  if (address) {
    channels.push({
      id: 'endereco',
      icon: 'mdi-map-marker-outline',
      label: 'Endereço',
      value: address,
      url: null,
    })
  }
  return channels
}
