import Link from 'next/link'

import { Container } from '@/components/Container'
import { normeNfS72701Url } from '@/config/links'

function ShieldIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 3l7.5 3v5.25c0 4.5-3.15 8.4-7.5 9.75-4.35-1.35-7.5-5.25-7.5-9.75V6L12 3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8.75 12l2.25 2.25 4.25-4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Specialisation() {
  return (
    <section
      id="specialisation"
      aria-labelledby="specialisation-title"
      className="pt-6 pb-16 sm:pt-12 sm:pb-28"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-[0.2em] text-green-700 uppercase">
              Fait par un pro, pour les pros
            </p>
            <h2
              id="specialisation-title"
              className="mt-4 text-[1.875rem] leading-tight font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl sm:leading-[1.1]"
            >
              Un outil sur mesure
              <br />
              <span className="text-gray-400">
                pour les pros de l'escalade et de la montagne.
              </span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              EPI Tranquille n'est pas un logiciel générique de gestion
              d'équipements de protection individuelle (EPI), difficile à
              utiliser. Développé par un moniteur d'escalade en milieux naturels
              pour les encadrant·es et les clubs de sports de montagne et de
              pleine nature, cet outil est adapté à nos obligations légales et
              évolue avec nos pratiques.
            </p>
          </div>

          <div className="rounded-3xl border border-green-100 bg-[#f1fbf5] p-8 lg:col-span-5">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-green-100">
              <ShieldIcon className="h-7 w-7 text-green-700" />
            </span>
            <p className="mt-6 text-xl font-bold tracking-tight text-gray-950">
              Conçu selon la norme{' '}
              <a
                href={normeNfS72701Url}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap underline decoration-green-300 underline-offset-4 hover:decoration-green-700"
              >
                NF S72-701 (2008)
              </a>
              .
            </p>
            <p className="mt-3 text-base leading-relaxed text-gray-600">
              Identification de chaque EPI, fiche de vie, contrôles périodiques
              et historique des prêts : EPI Tranquille vous aide à tenir le
              suivi de vos EPI d'escalade, d'alpinisme et de spéléologie tel
              que le décrit la norme.
            </p>
            <Link
              href="/pour-qui"
              className="mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-gray-950 hover:text-green-700"
            >
              Pour qui est conçu EPI Tranquille ?
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
