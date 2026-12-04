import Link from 'next/link'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { GuidemateLogo } from '@/components/GuidemateLogo'
import { guidemate } from '@/lib/guidemate'

function ArrowRightIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

/** Bandeau de la collaboration avec Guidemate, en milieu de page d'accueil. */
export function GuidemateBanner() {
  return (
    <section
      aria-label={`Collaboration avec ${guidemate.name}`}
      className="py-12 sm:py-16"
    >
      <Container>
        <div className="from-primary/10 ring-primary/15 relative mx-auto flex max-w-4xl flex-col gap-6 overflow-hidden rounded-3xl bg-linear-to-br via-green-50 to-white p-6 ring-1 sm:flex-row sm:items-center sm:p-8">
          <div className="flex-none self-start rounded-2xl bg-white px-4 py-3 text-xl shadow-md ring-1 ring-gray-900/5 sm:self-center">
            <GuidemateLogo className="h-8" />
          </div>
          <div className="flex-auto">
            <p className="text-primary text-xs font-semibold tracking-wide uppercase">
              Outil complémentaire
            </p>
            <p className="mt-1 text-lg font-semibold text-gray-900">
              Vos clients avec {guidemate.name}, vos EPI avec EPI Tranquille
            </p>
            <p className="mt-1 text-sm text-gray-600">
              {guidemate.tagline}, même sans réseau. Deux outils pensés pour le
              terrain, qui se complètent.
            </p>
          </div>
          <div className="flex flex-none flex-col gap-2 sm:items-end">
            <Button
              href={guidemate.url}
              target="_blank"
              rel="noopener"
              color="primary"
              className="group gap-2"
            >
              Découvrir {guidemate.name}
              <ArrowRightIcon className="h-4 w-4 flex-none transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Link
              href="/guidemate"
              className="text-center text-sm text-gray-600 underline hover:text-gray-900"
            >
              En savoir plus
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
