/**
 * Telas do painel /deltaio, na ordem do menu do Directus (setup-schema.mjs do delta-io-cms).
 * Rótulos, ajudas, escolhas e regras espelham o setup-schema.mjs: ao mudar um campo lá,
 * ajuste aqui também.
 *
 * Tipos de campo: text, textarea, rich, slug, select, combobox, tags, date, boolean,
 * file, relation, social, section (título de bloco) e notice (aviso).
 */
import { formatDate } from '../services/cmsMappers'

export const STATUS = {
  draft: { label: 'Rascunho', color: 'status-draft', icon: 'mdi-pencil-outline' },
  published: { label: 'Publicado', color: 'primary', icon: 'mdi-check-circle-outline' },
  archived: { label: 'Arquivado', color: 'status-archived', icon: 'mdi-archive-outline' },
}

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const RULES = {
  slug: (v) =>
    !v ||
    SLUG_PATTERN.test(v) ||
    'Use só letras minúsculas sem acento, números e hífens (ex.: ia-no-dia-a-dia).',
  url: (v) => !v || /^https?:\/\//.test(v) || 'Informe uma URL começando com http:// ou https://',
  link: (v) =>
    !v ||
    /^(#|\/|https?:\/\/|mailto:|tel:)/.test(v) ||
    'Use uma âncora (#contato), um caminho (/blog) ou uma URL completa (https://...).',
  email: (v) => !v || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) || 'Informe um e-mail válido.',
  whatsapp: (v) =>
    !v || /^[0-9+()\s-]{8,20}$/.test(v) || 'Use só números, espaços, parênteses, + e -.',
}

/** Gera um slug a partir de um texto: "Inteligência Artificial!" -> "inteligencia-artificial". */
export function slugify(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/, '')
}

const IMG = { accept: ['image/png', 'image/webp', 'image/jpeg'], kind: 'image' }
const LOGO = { accept: ['image/svg+xml', 'image/png', 'image/webp'], kind: 'image' }
const MB = 1024 * 1024

export const REDES = [
  { title: 'LinkedIn', value: 'linkedin' },
  { title: 'Instagram', value: 'instagram' },
  { title: 'X (Twitter)', value: 'x' },
  { title: 'GitHub', value: 'github' },
  { title: 'YouTube', value: 'youtube' },
  { title: 'Facebook', value: 'facebook' },
]
const CATEGORIAS_BLOG = [
  'Inteligência artificial',
  'Desenvolvimento',
  'Automação',
  'Segurança',
  'Setor público',
]
const CATEGORIAS_PROJETO = ['Sistema web', 'Automação']

const status = { key: 'status', type: 'status' }
const section = (title, icon) => ({ type: 'section', title, icon })

export const COLLECTIONS = [
  {
    key: 'delta_io',
    route: 'sobre',
    label: 'Sobre a Delta.io',
    icon: 'mdi-check-decagram-outline',
    singleton: true,
    description: 'Contato do site: e-mail, WhatsApp, endereço e redes sociais.',
    siteUrl: () => '/',
    fields: [
      { type: 'notice', text: 'Campos vazios usam o conteúdo padrão do site.' },
      section('Contato', 'mdi-card-account-mail-outline'),
      {
        key: 'email',
        type: 'text',
        label: 'E-mail',
        half: true,
        inputType: 'email',
        icon: 'mdi-email-outline',
        placeholder: 'contato@deltaio.com.br',
        rule: 'email',
        help: 'O botão do bloco Contato abre um e-mail para este endereço.',
      },
      {
        key: 'whatsapp',
        type: 'text',
        label: 'WhatsApp',
        half: true,
        inputType: 'tel',
        icon: 'mdi-whatsapp',
        placeholder: '+55 (86) 90000-0000',
        rule: 'whatsapp',
        help: 'Com DDD. O link do WhatsApp usa só os números.',
      },
      {
        key: 'endereco',
        type: 'textarea',
        label: 'Endereço',
        help: 'Opcional. Aparece na lista de contatos.',
      },
      {
        key: 'redes_sociais',
        type: 'social',
        label: 'Redes sociais',
        help: 'Aparecem em "Acompanhe a Delta.io" (na ordem da lista). Vazio: redes padrão do site.',
      },
    ],
  },
  {
    key: 'posts',
    route: 'blog',
    label: 'Blog',
    singular: 'artigo',
    plural: 'artigos',
    icon: 'mdi-post-outline',
    description: 'Artigos do blog (/blog/<slug>). Só os publicados aparecem no site.',
    listFields: ['id', 'status', 'titulo', 'slug', 'categoria', 'data_publicacao', 'imagem_capa'],
    sort: ['-data_publicacao', '-date_created'],
    title: (item) => item.titulo,
    subtitle: (item) =>
      [item.categoria, formatDate(item.data_publicacao)].filter(Boolean).join(' · '),
    image: { field: 'imagem_capa', preset: 'blog-capa' },
    siteUrl: (item) => (item.slug ? `/blog/${item.slug}` : null),
    // Campos curtos empilhados à esquerda e a capa à direita, na mesma linha (FormView).
    split: { fields: ['categoria', 'data_publicacao', 'tags'], cover: 'imagem_capa' },
    fields: [
      status,
      { key: 'titulo', type: 'text', label: 'Título', required: true },
      {
        key: 'slug',
        type: 'slug',
        label: 'Slug',
        required: true,
        from: 'titulo',
        prefix: '/blog/',
        help: 'Endereço do artigo. Evite mudar depois de publicar (links antigos quebram).',
      },
      {
        key: 'categoria',
        type: 'select',
        label: 'Categoria',
        half: true,
        options: CATEGORIAS_BLOG,
        help: 'Usada nos filtros de /blog. Vazio: usa a primeira tag.',
      },
      {
        key: 'data_publicacao',
        type: 'date',
        label: 'Data de publicação',
        half: true,
        help: 'Ordena os artigos (mais recente primeiro). Vazio: preenchida ao publicar.',
      },
      {
        key: 'imagem_capa',
        type: 'file',
        label: 'Imagem de capa',
        folder: 'Blog',
        ...IMG,
        maxBytes: 5 * MB,
        preset: 'blog-capa',
        help: 'Proporção 16:10 (ex.: 1600 × 1000 px). Vazio: ilustração padrão.',
      },
      {
        key: 'conteudo',
        type: 'rich',
        label: 'Conteúdo',
        folder: 'Conteúdo',
        help: 'Texto do artigo. Imagens enviadas aqui vão para a pasta Site/Conteúdo.',
      },
      { key: 'tags', type: 'tags', label: 'Tags', help: 'Palavras-chave exibidas no artigo.' },
    ],
  },
  {
    key: 'clientes',
    route: 'clientes',
    group: 'Clientes e feedbacks',
    label: 'Clientes',
    singular: 'cliente',
    plural: 'clientes',
    icon: 'mdi-domain',
    description: 'Logos dos clientes (só aparecem os publicados com logo).',
    ordered: true,
    listFields: ['id', 'status', 'nome', 'segmento', 'logo', 'ordem'],
    title: (item) => item.nome,
    subtitle: (item) => item.segmento,
    image: { field: 'logo', preset: 'logo-cliente', contain: true, dark: true },
    siteUrl: () => '/#clientes',
    // Mesmo layout do Blog: campo principal no topo; campos curtos à esquerda e imagem à direita.
    lead: 'nome',
    split: { fields: ['segmento', 'site'], cover: 'logo' },
    fields: [
      status,
      {
        key: 'nome',
        type: 'text',
        label: 'Nome',
        required: true,
        help: 'Também é o texto alternativo do logo.',
      },
      {
        key: 'segmento',
        type: 'text',
        label: 'Segmento',
        half: true,
        placeholder: 'ex.: Educação',
      },
      {
        key: 'logo',
        type: 'file',
        label: 'Logo',
        folder: 'Clientes',
        ...LOGO,
        maxBytes: 2 * MB,
        preset: 'logo-cliente',
        dark: true,
        help: 'SVG ou PNG com fundo transparente, de preferência claro (o bloco tem fundo escuro). Sem logo, o cliente não aparece no bloco de logos.',
      },
      {
        key: 'site',
        type: 'text',
        label: 'Site',
        inputType: 'url',
        icon: 'mdi-link-variant',
        placeholder: 'https://...',
        rule: 'url',
        help: 'Opcional: o logo vira link.',
      },
    ],
  },
  {
    key: 'depoimentos',
    route: 'depoimentos',
    group: 'Clientes e feedbacks',
    label: 'Depoimentos',
    singular: 'depoimento',
    plural: 'depoimentos',
    icon: 'mdi-format-quote-close',
    description: 'Depoimentos do carrossel do bloco "Clientes e feedbacks".',
    ordered: true,
    listFields: [
      'id',
      'status',
      'autor_nome',
      'autor_cargo',
      'texto',
      'foto',
      'destaque',
      'ordem',
      'cliente.nome',
    ],
    title: (item) => item.autor_nome || item.cliente?.nome || 'Depoimento sem nome',
    subtitle: (item) => item.texto,
    image: { field: 'foto', preset: 'avatar', round: true },
    siteUrl: () => '/#clientes',
    lead: 'autor_nome',
    split: { fields: ['autor_cargo', 'destaque', 'cliente'], cover: 'foto' },
    fields: [
      status,
      { key: 'autor_nome', type: 'text', label: 'Nome' },
      {
        key: 'destaque',
        type: 'boolean',
        label: 'Destaque: abrir o carrossel com este depoimento',
      },
      {
        key: 'autor_cargo',
        type: 'text',
        label: 'Cargo e empresa',
        half: true,
        placeholder: 'ex.: Diretora, Escola X',
      },
      {
        key: 'foto',
        type: 'file',
        label: 'Foto',
        folder: 'Depoimentos',
        ...IMG,
        maxBytes: 2 * MB,
        preset: 'avatar',
        help: 'Opcional. Foto quadrada do autor.',
      },
      {
        key: 'cliente',
        type: 'relation',
        label: 'Cliente',
        half: true,
        collection: 'clientes',
        titleField: 'nome',
        help: 'Opcional. Sem nome do autor, o site usa o nome do cliente.',
      },
      {
        key: 'texto',
        type: 'textarea',
        label: 'Depoimento',
        required: true,
        help: 'Até quatro linhas: o desafio, o que a Delta.io entregou e o resultado.',
      },
    ],
  },
  {
    key: 'projetos',
    route: 'projetos',
    label: 'Projetos',
    singular: 'projeto',
    plural: 'projetos',
    icon: 'mdi-rocket-launch-outline',
    description: 'Portfólio: slider da página inicial, /projetos e /projetos/<slug>.',
    ordered: true,
    listFields: ['id', 'status', 'titulo', 'slug', 'categoria', 'imagem', 'ordem', 'cliente.nome'],
    title: (item) => item.titulo,
    subtitle: (item) => [item.categoria, item.cliente?.nome].filter(Boolean).join(' · '),
    image: { field: 'imagem', preset: 'projeto' },
    siteUrl: (item) => (item.slug ? `/projetos/${item.slug}` : null),
    split: { fields: ['categoria', 'cliente', 'tecnologias', 'link'], cover: 'imagem' },
    fields: [
      status,
      { key: 'titulo', type: 'text', label: 'Título', required: true },
      {
        key: 'slug',
        type: 'slug',
        label: 'Slug',
        required: true,
        from: 'titulo',
        prefix: '/projetos/',
        help: 'Endereço do projeto. Evite mudar depois de publicar (links antigos quebram).',
      },
      {
        key: 'categoria',
        type: 'combobox',
        label: 'Categoria',
        half: true,
        options: CATEGORIAS_PROJETO,
        help: 'Aparece acima do título. Pode digitar outra.',
      },
      {
        key: 'cliente',
        type: 'relation',
        label: 'Cliente',
        half: true,
        collection: 'clientes',
        titleField: 'nome',
      },
      {
        key: 'descricao',
        type: 'textarea',
        label: 'Descrição',
        help: 'Duas frases: o problema e o que foi entregue.',
      },
      {
        key: 'imagem',
        type: 'file',
        label: 'Imagem',
        folder: 'Projetos',
        ...IMG,
        maxBytes: 5 * MB,
        preset: 'projeto',
        help: 'Tela ou foto do projeto (ex.: 1600 × 1000 px). Vazio: ilustração padrão.',
      },
      {
        key: 'tecnologias',
        type: 'tags',
        label: 'Tecnologias',
        help: 'Viram as etiquetas da página do projeto.',
      },
      {
        key: 'link',
        type: 'text',
        label: 'Link externo',
        inputType: 'url',
        icon: 'mdi-link-variant',
        placeholder: 'https://...',
        rule: 'url',
      },
      section('Detalhamento (página do projeto)', 'mdi-format-list-numbered'),
      {
        key: 'dor_cliente',
        type: 'textarea',
        label: '01 · A dor do cliente',
        help: 'O problema ou a necessidade que o cliente tinha.',
      },
      {
        key: 'proposta',
        type: 'textarea',
        label: '02 · Nossa proposta',
        help: 'Como a Delta.io propôs resolver.',
      },
      {
        key: 'solucao_entregue',
        type: 'textarea',
        label: '03 · A solução entregue',
        help: 'O que foi efetivamente entregue e o resultado.',
      },
      {
        key: 'conteudo',
        type: 'rich',
        label: 'Conteúdo adicional',
        folder: 'Conteúdo',
        help: 'Opcional. Aparece depois do detalhamento.',
      },
    ],
  },
]

export const byRoute = Object.fromEntries(COLLECTIONS.map((c) => [c.route, c]))
export const byKey = Object.fromEntries(COLLECTIONS.map((c) => [c.key, c]))

/** Campos que guardam dados (sem blocos/avisos). */
export const dataFields = (config) => config.fields.filter((f) => f.key)

/** "artigo" -> "Artigo"; usado nos títulos ("Novo artigo", "Editar artigo"). */
export const capitalize = (text) => (text ? text[0].toUpperCase() + text.slice(1) : '')
