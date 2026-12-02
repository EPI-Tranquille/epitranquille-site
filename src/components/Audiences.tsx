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
      className="pb-20 sm:pb-24"
    >
      <Container>
        <div className="mx-auto max-w-2xl md:text-center lg:max-w-3xl">
          <h2 id="audiences-title" className="section-title">
            Pour qui est conçu EPI Tranquille ?
          </h2>
          <p className="section-subtitle">
            Encadrant·es indépendant·es, clubs, collectivités, établissements
            d'enseignement ou unités de secours en montagne : chacun gère ses
            EPI avec ses propres contraintes.
          </p>
        </div>

        <ul className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
          {audiences.map((audience) => (
            <li key={audience.id}>
              <Link
                href={`/pour-qui#${audience.id}`}
                className="group flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-gray-300"
              >
                <span className="bg-primary/10 text-primary ring-primary/20 group-hover:bg-primary flex h-11 w-11 items-center justify-center rounded-2xl ring-1 transition-colors group-hover:text-white">
                  <OutlineIcon
                    d={audienceIcons[audience.icon]}
                    className="h-6 w-6"
                  />
                </span>
                <span className="mt-4 text-base font-semibold text-gray-900">
                  {audience.shortName}
                </span>
                <span className="mt-1 text-sm text-gray-600">
                  {audience.tags.slice(0, 3).join(' · ')}
                </span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/pour-qui"
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gray-900 p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span
                aria-hidden="true"
                className="bg-primary/30 absolute -top-16 -right-16 h-40 w-40 rounded-full blur-3xl"
              />
              <span className="relative text-base font-semibold text-white">
                Découvrir comment EPI Tranquille s'adapte à chaque public
              </span>
              <span className="text-primary relative mt-6 inline-flex items-center gap-2 text-sm font-semibold">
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
