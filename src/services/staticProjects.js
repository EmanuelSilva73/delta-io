/**
 * Projetos estáticos de `src/data/site.js` no formato usado pelas seções de projetos.
 * São exibidos quando o CMS não está configurado, falha ou não tem projetos publicados.
 */
import { projects } from '../data/site'

export const staticProjects = projects.map((project) => ({
  ...project,
  technologies: [],
  content: '',
  external_link: null,
  url: `/projetos/${project.slug}`,
  internal: true,
}))

export const findStaticProject = (slug) =>
  staticProjects.find((project) => project.slug === slug) ?? null
