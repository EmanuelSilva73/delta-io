// Artigos do blog. Os arquivos de src/data/blog são gerados pelo painel (bun run painel):
// não edite à mão. Sem artigo publicado, o blog some do menu, da página inicial e do sitemap.
import artigos from '../data/blog/artigos.json'

const textos = import.meta.glob('../data/blog/artigos/*.json', { import: 'html' })

export { artigos }
export const temBlog = artigos.length > 0

/** Dados e texto de um artigo, ou null se ele não existe. */
export async function carregarArtigo(slug) {
  const artigo = artigos.find((a) => a.slug === slug)
  const carregar = textos[`../data/blog/artigos/${slug}.json`]
  return artigo && carregar ? { ...artigo, html: await carregar() } : null
}

const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
]
/** "2027-01-01T09:00:00" -> "1 de janeiro de 2027" (sem fuso: vale a data digitada no painel). */
export function dataPorExtenso(data) {
  const [ano, mes, dia] = data.slice(0, 10).split('-').map(Number)
  return `${dia} de ${MESES[mes - 1]} de ${ano}`
}

const AZUL = { bg: '#E6EDFF', fg: '#1D4ED8' }
const CAJU = { bg: '#FFEBD9', fg: '#B4530F' }
/** Capa de quem não tem foto: cor e ícone da categoria. */
const CATEGORIAS = {
  'Setor público': {
    ...AZUL,
    icone: 'M3 21h18 M5 21V10 M19 21V10 M9 21v-7 M15 21v-7 M12 3l9 6H3z',
  },
  Desenvolvimento: { ...CAJU, icone: 'M8 8l-4 4 4 4 M16 8l4 4-4 4 M13 5l-2 14' },
  Automação: {
    ...AZUL,
    icone: 'M4 12a8 8 0 0 1 14-5.3 M20 12a8 8 0 0 1-14 5.3 M18 3v4h-4 M6 21v-4h4',
  },
  'Inteligência artificial': {
    ...CAJU,
    icone: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z M19 16v4 M17 18h4',
  },
  Segurança: { ...AZUL, icone: 'M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z M9 12l2 2 4-4' },
  Novidades: { ...CAJU, icone: 'M4 10v4h3l8 4V6l-8 4z M18 9a4 4 0 0 1 0 6' },
}
export const visual = (categoria) => CATEGORIAS[categoria] ?? CATEGORIAS['Setor público']
