/**
 * Artigos estáticos de `src/data/site.js` no formato usado pelas seções do blog.
 * São exibidos quando o CMS não está configurado, falha ou não tem artigos publicados.
 */
import { blogPosts } from '../data/site'

export const staticPosts = blogPosts.map((post) => ({
  ...post,
  tags: post.category ? [post.category] : [],
  url: `/blog/${post.slug}`,
  internal: true,
}))

export const findStaticPost = (slug) => staticPosts.find((post) => post.slug === slug) ?? null
