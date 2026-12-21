import { type Metadata } from 'next'

import { Container } from '@/components/Container'
import { GuideBrowser } from '@/components/GuideBrowser'
import { JsonLd } from '@/components/JsonLd'
import { getAllArticles } from '@/lib/articles'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Guide',
  description:
    'Le guide EPI Tranquille : réglementation, contrôles, durée de vie et modèles gratuits pour gérer votre registre EPI en escalade, canyoning, spéléologie et via ferrata.',
  path: '/guide',
  ownCover: true,
})

// Reference guide shown large at the top, then two articles beside it.
const FEATURED_SLUG = 'pourquoi-registre-epi-obligatoire'
const HIGHLIGHTED_SLUGS = ['gestion-controle-epi', 'duree-de-vie-epi']

export default async function GuidePage() {
  let articles = await getAllArticles()

  return (
    <section className="pt-12 pb-20 sm:pt-20 sm:pb-28">
      <Container>
        <JsonLd data={breadcrumbSchema([{ name: 'Guide', path: '/guide' }])} />
        <div className="mx-auto max-w-3xl sm:text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-green-700 uppercase">
            Guide
          </p>
          <h1 className="mt-4 text-[2rem] leading-tight font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl sm:leading-[1.1]">
            Tout savoir pour gérer vos EPI.
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600 sm:mt-6">
            Réglementation, contrôles, durée de vie et modèles prêts à l'emploi,
            pour les pros de l'escalade et de la montagne.
          </p>
        </div>

        {articles.length === 0 ? (
          <p className="mt-16 text-center text-gray-600">
            Les premiers articles arrivent très bientôt.
          </p>
        ) : (
          <GuideBrowser
            articles={articles}
            featuredSlug={FEATURED_SLUG}
            highlightedSlugs={HIGHLIGHTED_SLUGS}
          />
        )}
      </Container>
    </section>
  )
}
