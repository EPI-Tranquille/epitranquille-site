'use client'

import clsx from 'clsx'
import Link from 'next/link'
import { useState } from 'react'

import {
  type ArticleCategory,
  articleCategories,
} from '@/lib/articleCategories'
import { type ArticleWithSlug } from '@/lib/articles'

type Filter = 'all' | ArticleCategory

function formatShortDate(dateString: string) {
  return new Date(`${dateString}T00:00:00Z`).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function articleHref(article: ArticleWithSlug) {
  return `/guide/${article.slug}`
}

function cardTitle(article: ArticleWithSlug) {
  return article.shortTitle ?? article.title
}

const categoryIcons: Record<ArticleCategory, React.ReactNode> = {
  reglementation: (
    <path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v16H5.5A1.5 1.5 0 0 0 4 20.5zM4 20.5A1.5 1.5 0 0 0 5.5 22H20" />
  ),
  controles: (
    <>
      <path d="M12 3l7.5 3v5.25c0 4.5-3.15 8.4-7.5 9.75-4.35-1.35-7.5-5.25-7.5-9.75V6L12 3z" />
      <path d="M8.75 12l2.25 2.25 4.25-4.5" />
    </>
  ),
  modeles: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M3 15h18M9 4v16" />
    </>
  ),
  actualites: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
}

function CategoryIcon({ category }: { category: ArticleCategory }) {
  return (
    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-white text-green-700">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[1.375rem] w-[1.375rem]"
      >
        {categoryIcons[category]}
      </svg>
    </span>
  )
}

function FeaturedCard({ article }: { article: ArticleWithSlug }) {
  return (
    <Link
      href={articleHref(article)}
      className="group flex flex-col rounded-3xl border border-green-100 bg-[#f1fbf5] p-6 transition-colors hover:border-green-200 sm:col-span-2 sm:p-10 lg:row-span-2"
    >
      <span className="bg-primary self-start rounded-full px-3 py-1 text-xs font-bold text-green-950 sm:text-[0.8125rem]">
        Le guide de référence
      </span>
      <h2 className="mt-5 max-w-xl text-2xl leading-tight font-bold tracking-[-0.025em] text-gray-950 sm:mt-6 sm:text-4xl sm:leading-[1.15]">
        {article.title}
      </h2>
      <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-gray-700 sm:mt-4 sm:text-[1.0625rem]">
        {article.description}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 lg:mt-auto lg:pt-8">
        <span className="rounded-full bg-gray-950 px-5 py-3 text-[0.9375rem] font-bold text-white transition-colors group-hover:bg-gray-800">
          Lire le guide
        </span>
        <span className="text-sm text-gray-600">
          {article.readingMinutes} min
          {article.updated &&
            ` · mis à jour le ${formatShortDate(article.updated)}`}
        </span>
      </div>
    </Link>
  )
}

function HighlightCard({ article }: { article: ArticleWithSlug }) {
  return (
    <Link
      href={articleHref(article)}
      className="group hidden flex-col rounded-3xl bg-gray-100 p-7 transition-colors hover:bg-[#f1fbf5] sm:flex"
    >
      <span className="text-[0.8125rem] font-semibold text-green-700">
        {articleCategories[article.category]} · {article.readingMinutes} min
      </span>
      <h2 className="mt-3 line-clamp-2 text-[1.1875rem] leading-snug font-bold text-gray-950">
        {cardTitle(article)}
      </h2>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600">
        {article.description}
      </p>
      <span className="mt-auto pt-5 text-sm font-semibold text-gray-950">
        Lire{' '}
        <span
          aria-hidden="true"
          className="inline-block transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </span>
    </Link>
  )
}

function CompactCard({
  article,
  className,
}: {
  article: ArticleWithSlug
  className?: string
}) {
  return (
    <Link
      href={articleHref(article)}
      className={clsx(
        'flex items-center gap-4 rounded-[1.25rem] bg-gray-100 px-4 py-3.5 transition-colors hover:bg-[#f1fbf5] sm:px-5 sm:py-4',
        className,
      )}
    >
      <CategoryIcon category={article.category} />
      <span className="min-w-0">
        <h3 className="line-clamp-2 text-base leading-snug font-bold text-gray-950">
          {cardTitle(article)}
        </h3>
        <span className="mt-1 block text-[0.8125rem] text-gray-600">
          {articleCategories[article.category]} · {article.readingMinutes} min
        </span>
      </span>
    </Link>
  )
}

function TutorialsCard() {
  return (
    <Link
      href="/tutoriels"
      className="flex items-center gap-4 rounded-[1.25rem] bg-gray-950 px-4 py-3.5 transition-colors hover:bg-gray-800 sm:px-5 sm:py-4"
    >
      <span className="bg-primary flex h-11 w-11 flex-none items-center justify-center rounded-2xl text-green-950">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          className="h-[1.375rem] w-[1.375rem]"
        >
          <path d="M9 7.5l8 4.5-8 4.5z" />
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block text-base leading-snug font-bold text-white">
          Tutos vidéo
        </span>
        <span className="mt-1 block text-[0.8125rem] text-gray-300">
          L'app en quelques minutes
        </span>
      </span>
    </Link>
  )
}

export function GuideBrowser({
  articles,
  featuredSlug,
  highlightedSlugs,
}: {
  articles: ArticleWithSlug[]
  featuredSlug: string
  highlightedSlugs: string[]
}) {
  let [filter, setFilter] = useState<Filter>('all')

  let featured = articles.find((article) => article.slug === featuredSlug)
  let highlighted = highlightedSlugs
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((article): article is ArticleWithSlug => Boolean(article))
  let shownAbove = new Set([featuredSlug, ...highlightedSlugs])

  // Only offer the themes that have at least one article.
  let filters: { value: Filter; label: string }[] = [
    { value: 'all', label: 'Tous' },
    ...(Object.keys(articleCategories) as ArticleCategory[])
      .filter((category) =>
        articles.some((article) => article.category === category),
      )
      .map((category) => ({
        value: category,
        label: articleCategories[category],
      })),
  ]

  // "Tous" lists what is not shown above (highlighted articles too on
  // phones, where their large cards are hidden); a theme lists all of its
  // articles.
  let listed =
    filter === 'all'
      ? [
          ...highlighted,
          ...articles.filter((article) => !shownAbove.has(article.slug)),
        ]
      : articles.filter((article) => article.category === filter)

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {featured && <FeaturedCard article={featured} />}
        {highlighted.map((article) => (
          <HighlightCard key={article.slug} article={article} />
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-4 sm:mt-14 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-xl font-bold tracking-tight text-gray-950 sm:text-[1.375rem]">
          Aussi dans le guide
        </h2>
        <div
          role="group"
          aria-label="Filtrer par thème"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {filters.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
              className={clsx(
                'flex-none rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors',
                filter === option.value
                  ? 'bg-gray-950 text-white'
                  : 'border border-gray-200 text-gray-700 hover:border-gray-300 hover:text-gray-950',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {listed.map((article) => (
          <CompactCard
            key={article.slug}
            article={article}
            className={clsx(
              filter === 'all' &&
                highlightedSlugs.includes(article.slug) &&
                'sm:hidden',
            )}
          />
        ))}
        {filter === 'all' && <TutorialsCard />}
      </div>
    </>
  )
}
