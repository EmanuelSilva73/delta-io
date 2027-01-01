/**
 * Pré-renderização das páginas públicas (roda no build, depois de `vite build` e do build
 * SSR de src/entry-server.js).
 *
 * Para cada rota de src/site/routes.js grava um HTML pronto, com o conteúdo da página e o
 * <head> completo (título, descrição, canonical, Open Graph, Twitter e dados estruturados):
 *   /          -> dist/index.html
 *   /servicos  -> dist/servicos.html   (o Cloudflare serve /servicos a partir desse arquivo)
 * Também grava dist/404.html (respondido com status 404 para endereços inexistentes) e
 * cópias simples do app para as telas fixas do painel /deltaio (fora dos buscadores).
 * No navegador, src/main.js monta o site normalmente por cima do HTML pronto.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
const SSR = join(ROOT, 'dist-ssr', 'entry-server.js')

const SITE = 'https://deltaio.com.br'
const OG_IMAGE = `${SITE}/og-delta-io.png`

const PAINEL = [
  '/deltaio',
  '/deltaio/entrar',
  '/deltaio/esqueci-senha',
  '/deltaio/redefinir-senha',
  '/deltaio/sobre',
  '/deltaio/blog',
  '/deltaio/clientes',
  '/deltaio/depoimentos',
  '/deltaio/projetos',
]

const SERVICOS = {
  '/consultoria-pntp': 'Consultoria PNTP',
  '/ouvidoria': 'Ouvidoria',
  '/e-sic': 'e-SIC',
  '/portal-da-transparencia': 'Portal da Transparência',
  '/diario-oficial': 'Diário Oficial eletrônico',
  '/carta-de-servicos': 'Carta de Serviços ao Usuário',
  '/solucoes-personalizadas': 'Soluções personalizadas para o setor público',
  '/sites-institucionais': 'Criação de sites institucionais',
  '/lojas-virtuais': 'Criação de lojas virtuais',
  '/landing-pages': 'Landing pages para campanhas',
  '/sistemas-web': 'Sistemas web sob medida',
  '/automacao-e-integracoes': 'Automação e integrações',
  '/hospedagem-e-manutencao': 'Hospedagem e manutenção de sites',
}

const ORGANIZACAO = {
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#organizacao`,
  name: 'Delta.io',
  url: `${SITE}/`,
  logo: `${SITE}/logo-delta-io.png`,
  image: OG_IMAGE,
  description:
    'Sites institucionais, Portal da Transparência, Ouvidoria, e-SIC, Diário Oficial, Carta de Serviços e consultoria PNTP para prefeituras, câmaras e empresas.',
  email: 'suporte.deltaio@gmail.com',
  taxID: '69.356.711/0001-08',
  foundingDate: '2021',
  founder: { '@type': 'Person', name: 'Emanuel Silva' },
  areaServed: { '@type': 'Country', name: 'Brasil' },
  address: [
    {
      '@type': 'PostalAddress',
      addressLocality: 'Serra Talhada',
      addressRegion: 'PE',
      postalCode: '56900-000',
      addressCountry: 'BR',
    },
    {
      '@type': 'PostalAddress',
      addressLocality: 'Teresina',
      addressRegion: 'PI',
      addressCountry: 'BR',
    },
    {
      '@type': 'PostalAddress',
      addressLocality: 'Araripina',
      addressRegion: 'PE',
      addressCountry: 'BR',
    },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '18:00',
  },
}

const esc = (texto) =>
  String(texto ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

// JSON dentro de <script>: "<" vira \u003c para não fechar a tag.
const jsonLd = (dados) =>
  `<script type="application/ld+json">${JSON.stringify(dados).replace(/</g, '\\u003c')}</script>`

/** Imagem da prévia do link: a capa do artigo ou a padrão do site. */
const imagem = ({ artigo }) => (artigo?.foto ? SITE + artigo.foto.compartilhar : OG_IMAGE)

function dadosEstruturados(path, meta, url) {
  const grafo = [ORGANIZACAO]
  grafo.push({
    '@type': 'WebPage',
    '@id': `${url}#pagina`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: 'pt-BR',
    isPartOf: { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Delta.io' },
    publisher: { '@id': ORGANIZACAO['@id'] },
  })
  if (SERVICOS[path]) {
    grafo.push({
      '@type': 'Service',
      name: SERVICOS[path],
      description: meta.description,
      url,
      provider: { '@id': ORGANIZACAO['@id'] },
      areaServed: { '@type': 'Country', name: 'Brasil' },
    })
  }
  const { artigo } = meta
  if (artigo) {
    grafo.push({
      '@type': 'BlogPosting',
      headline: artigo.titulo,
      description: artigo.resumo,
      image: imagem(meta),
      datePublished: `${artigo.data}-03:00`,
      articleSection: artigo.categoria,
      author: { '@type': 'Person', name: artigo.autor },
      publisher: { '@id': ORGANIZACAO['@id'] },
      mainEntityOfPage: { '@id': `${url}#pagina` },
      inLanguage: 'pt-BR',
    })
  }
  if (path !== '/') {
    const trilha = [
      { name: 'Início', item: `${SITE}/` },
      ...(artigo ? [{ name: 'Blog', item: `${SITE}/blog` }] : []),
      { name: artigo?.titulo ?? meta.title.split(' | ')[0], item: url },
    ]
    grafo.push({
      '@type': 'BreadcrumbList',
      itemListElement: trilha.map((t, i) => ({ '@type': 'ListItem', position: i + 1, ...t })),
    })
  }
  return jsonLd({ '@context': 'https://schema.org', '@graph': grafo })
}

function cabecalho(path, meta) {
  const url = path === '/' ? `${SITE}/` : `${SITE}${path}`
  const titulo = esc(meta.title)
  const descricao = esc(meta.description)
  if (meta.noindex) {
    return `<title>${titulo}</title>\n    <meta name="description" content="${descricao}">\n    <meta name="robots" content="noindex">`
  }
  return [
    `<title>${titulo}</title>`,
    `<meta name="description" content="${descricao}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="${meta.artigo ? 'article' : 'website'}">`,
    `<meta property="og:locale" content="pt_BR">`,
    `<meta property="og:site_name" content="Delta.io">`,
    `<meta property="og:title" content="${titulo}">`,
    `<meta property="og:description" content="${descricao}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${imagem(meta)}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(meta.artigo?.foto?.alt || 'Delta.io: sites, sistemas e transparência pública')}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${titulo}">`,
    `<meta name="twitter:description" content="${descricao}">`,
    `<meta name="twitter:image" content="${imagem(meta)}">`,
    dadosEstruturados(path, meta, url),
  ].join('\n    ')
}

function montar(modelo, path, meta, html) {
  const semCabecalho = modelo
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta name="description"[^>]*>\s*/i, '')
  return semCabecalho
    .replace('</head>', () => `  ${cabecalho(path, meta)}\n  </head>`)
    .replace('<div id="app"></div>', () => `<div id="app">${html}</div>`)
}

async function gravar(arquivo, conteudo) {
  await mkdir(dirname(arquivo), { recursive: true })
  await writeFile(arquivo, conteudo)
}

const modelo = await readFile(join(DIST, 'index.html'), 'utf8')
const { artigos, paths, render } = await import(pathToFileURL(SSR).href)

// Painel: o app sem conteúdo pré-renderizado (precisa de login), fora dos buscadores.
const painel = modelo.replace(
  '</head>',
  '  <meta name="robots" content="noindex, nofollow">\n  </head>',
)
for (const path of PAINEL) await gravar(join(DIST, `${path}.html`), painel)

for (const path of paths) {
  const { html, meta } = await render(path)
  if (!meta.title || !meta.description) throw new Error(`Rota sem título/descrição: ${path}`)
  await gravar(
    join(DIST, path === '/' ? 'index.html' : `${path}.html`),
    montar(modelo, path, meta, html),
  )
}

// Sitemap: as páginas fixas de public/sitemap.xml e, com artigos publicados, o blog.
if (artigos.length) {
  const mapa = join(DIST, 'sitemap.xml')
  const linha = (path, data) =>
    `  <url><loc>${SITE}${path}</loc><lastmod>${data.slice(0, 10)}</lastmod></url>\n`
  const blog =
    linha('/blog', artigos[0].data) + artigos.map((a) => linha(`/blog/${a.slug}`, a.data)).join('')
  await writeFile(mapa, (await readFile(mapa, 'utf8')).replace('</urlset>', `${blog}</urlset>`))
}

const naoEncontrada = await render('/pagina-nao-encontrada')
await gravar(join(DIST, '404.html'), montar(modelo, '/404', naoEncontrada.meta, naoEncontrada.html))

await rm(join(ROOT, 'dist-ssr'), { recursive: true, force: true })
console.log(`Pré-renderizadas ${paths.length} páginas, a 404 e ${PAINEL.length} telas do painel.`)
