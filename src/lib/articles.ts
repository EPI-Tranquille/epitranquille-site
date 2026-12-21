import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

import { type ArticleCategory } from '@/lib/articleCategories'

export {
  type ArticleCategory,
  articleCategories,
} from '@/lib/articleCategories'

export interface Article {
  title: string
  /** Titre court affiché sur les cartes de la page /guide. */
  shortTitle?: string
  description: string
  category: ArticleCategory
  author: string
  date: string
  /** Date de dernière mise à jour du contenu (AAAA-MM-JJ), si différente. */
  updated?: string
}

export interface ArticleWithSlug extends Article {
  slug: string
  /** Temps de lecture estimé, en minutes. */
  readingMinutes: number
}

const WORDS_PER_MINUTE = 220

async function readingMinutes(slug: string) {
  let source = await readFile(path.join(GUIDE_DIR, slug, 'page.mdx'), 'utf8')
  // Leave out the metadata exports at the top of the file.
  let body = source.replace(/^export const [\s\S]*?^}\n/gm, '')
  let words = body.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}

// Champs Open Graph propres à un article, à passer à pageMetadata
// (src/lib/seo.ts). L'image de couverture est générée par le fichier
// opengraph-image.tsx du dossier de l'article.
export function articleOpenGraph(article: Article) {
  return {
    type: 'article' as const,
    publishedTime: article.date,
    modifiedTime: article.updated ?? article.date,
    authors: [article.author],
  }
}

const GUIDE_DIR = path.join(process.cwd(), 'src/app/(main)/guide')

async function importArticle(slug: string): Promise<ArticleWithSlug | null> {
  try {
    let { article } = (await import(
      `../app/(main)/guide/${slug}/page.mdx`
    )) as {
      article: Article
    }
    return { slug, ...article, readingMinutes: await readingMinutes(slug) }
  } catch {
    // Not every entry under guide/ is an article directory (e.g. page.tsx
    // itself lives one level up), skip anything that doesn't resolve.
    return null
  }
}

export async function getAllArticles(): Promise<ArticleWithSlug[]> {
  let entries = await readdir(GUIDE_DIR, { withFileTypes: true })
  let slugs = entries.filter((entry) => entry.isDirectory()).map((e) => e.name)

  let articles = await Promise.all(slugs.map(importArticle))

  return articles
    .filter((article): article is ArticleWithSlug => article !== null)
    .sort((a, z) => +new Date(z.date) - +new Date(a.date))
}
