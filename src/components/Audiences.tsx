import Link from 'next/link'

import { Container } from '@/components/Container'
import { OutlineIcon, audienceIcons, audiences } from '@/lib/audiences'

/**
 * Section « Pour qui ? » de la home : une carte par public, chacune liée à
 * son ancre sur /pour-qui (maillage interne avec des ancres explicites).
 */
export function Audiences() {
  return (
    <section
      id="pour-qui"
      aria-labelledby="audiences-title"
      className="pb-16 sm:pb-28"
    >
      <Container>
        <div className="mx-auto max-w-3xl sm:text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-green-700 uppercase">
            Pour qui ?
          </p>
          <h2
            id="audiences-title"
            className="mt-4 text-[1.875rem] leading-tight font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl sm:leading-[1.1]"
          >
            Pour qui est conçu EPI Tranquille ?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            Encadrant·es indépendant·es, clubs, collectivités, établissements
            d'enseignement ou unités de secours en montagne : chacun gère ses
            EPI avec ses propres contraintes.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {audiences.map((audience) => (
            <li key={audience.id}>
              <Link
                href={`/pour-qui#${audience.id}`}
                className="group flex h-full items-start gap-4 rounded-3xl bg-gray-100 p-6 transition-colors hover:bg-[#f1fbf5] sm:flex-col sm:gap-0 sm:p-7"
              >
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-white text-green-700 shadow-sm ring-1 ring-gray-200 transition-colors group-hover:bg-gray-950 group-hover:text-white group-hover:ring-gray-950">
                  <OutlineIcon
                    d={audienceIcons[audience.icon]}
                    className="h-6 w-6"
                  />
                </span>
                <span className="sm:mt-5">
                  <span className="block text-lg leading-snug font-bold tracking-tight text-gray-950">
                    {audience.shortName}
                  </span>
                  <span className="mt-1 block text-[0.9375rem] text-gray-600">
                    {audience.tags.slice(0, 3).join(' · ')}
                  </span>
                </span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/pour-qui"
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gray-950 p-6 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-primary/30 blur-3xl"
              />
              <span className="relative text-lg leading-snug font-bold tracking-tight text-white">
                Découvrir comment EPI Tranquille s'adapte à chaque public
              </span>
              <span className="relative mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-primary">
                Voir tous les publics
                <OutlineIcon
                  d={audienceIcons.arrow}
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </li>
        </ul>
      </Container>
    </section>
  )
}
