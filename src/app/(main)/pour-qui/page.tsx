import Link from 'next/link'

import { CallToAction } from '@/components/CallToAction'
import { Container } from '@/components/Container'
import { normeNfS72701Url } from '@/config/links'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'
import {
  OutlineIcon,
  audienceIcons as icons,
  audiences,
  type Audience,
} from '@/lib/audiences'
import { type Metadata } from 'next'

export const metadata: Metadata = pageMetadata({
  title: 'Pour qui est fait EPI Tranquille ?',
  description:
    "Registre EPI sur mesure pour les encadrant·es d'escalade, canyoning, alpinisme, spéléologie et via ferrata (BE, DEJEPS, DESJEPS, CQP, guides), les clubs, salles d'escalade, collectivités, universités, SUAPS et organismes de secours (PGHM, CRS Montagne, SDIS). Conçu selon la norme NF S72-701.",
  path: '/pour-qui',
  ownCover: true,
})

function AudienceCard({ audience }: { audience: Audience }) {
  return (
    <article
      id={audience.id}
      className="group relative flex scroll-mt-24 flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-gray-300 sm:p-8"
    >
      <div className="flex items-start gap-4">
        <div className="bg-primary/10 text-primary ring-primary/20 group-hover:bg-primary flex h-12 w-12 flex-none items-center justify-center rounded-2xl ring-1 transition-colors group-hover:text-white">
          <OutlineIcon d={icons[audience.icon]} className="h-6 w-6" />
        </div>
        <h2 className="pt-2.5 text-lg/6 font-semibold text-gray-900">
          {audience.name}
        </h2>
      </div>

      <ul className="mt-5 flex flex-wrap gap-2">
        {audience.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
          Le problème
        </p>
        <p className="mt-2 text-sm/6 text-gray-600">{audience.pain}</p>
      </div>

      <div className="bg-primary/5 ring-primary/15 mt-6 flex flex-1 gap-3 rounded-2xl p-5 ring-1">
        <OutlineIcon
          d={icons.check}
          className="text-primary mt-0.5 h-5 w-5 flex-none"
        />
        <div>
          <p className="text-xs font-semibold tracking-wide text-green-900 uppercase">
            Avec EPI Tranquille
          </p>
          <p className="mt-2 text-sm/6 text-gray-700">{audience.benefit}</p>
        </div>
      </div>
    </article>
  )
}

function ContactCard() {
  return (
    <div className="relative flex flex-col justify-center overflow-hidden rounded-3xl bg-gray-900 p-8 sm:p-10">
      <div
        aria-hidden="true"
        className="bg-primary/30 absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl"
      />
      <h2 className="relative text-2xl font-medium tracking-tight text-white">
        Votre structure n'est pas dans la liste ?
      </h2>
      <p className="relative mt-4 text-base text-gray-300">
        Dès que vous gérez des EPI d'escalade, d'alpinisme, de canyoning ou de
        spéléologie, EPI Tranquille peut vous aider. Parlons de votre
        organisation et de vos besoins.
      </p>
      <Link
        href="/contact"
        className="bg-primary relative mt-8 inline-flex items-center gap-2 self-start rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
      >
        Nous contacter
        <OutlineIcon d={icons.arrow} className="h-4 w-4" />
      </Link>
    </div>
  )
}

export default function PourQuiPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: 'Pour qui ?', path: '/pour-qui' }])}
      />
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-32">
        <Container className="relative">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="section-title">
              Pour qui est conçu EPI Tranquille ?
            </h1>
            <p className="section-subtitle">
              EPI Tranquille est un outil sur mesure pour les professionnel·les
              et les structures de l'escalade, du canyoning, de l'alpinisme, de
              la spéléologie et de la via ferrata. Pas un logiciel générique de
              gestion d'EPI, difficile à utiliser : il est conçu par un moniteur
              d'escalade et évolue avec vos pratiques, seul·e ou en équipe.
            </p>
            <p className="border-primary/25 bg-primary/10 mt-6 inline-flex rounded-full border px-4 py-1.5 text-sm font-medium text-green-900">
              <span>
                Conçu selon la norme{' '}
                <a
                  href={normeNfS72701Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  NF S72-701 (2008)
                </a>
              </span>
            </p>
          </div>

          <nav
            aria-label="Publics"
            className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2"
          >
            {audiences.map((audience) => (
              <a
                key={audience.id}
                href={`#${audience.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-200 transition hover:text-gray-900 hover:ring-gray-300"
              >
                <OutlineIcon
                  d={icons[audience.icon]}
                  className="text-primary h-4 w-4"
                />
                {audience.shortName}
              </a>
            ))}
          </nav>

          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-6 sm:mt-16 lg:max-w-none lg:grid-cols-2 lg:gap-8">
            {audiences.map((audience) => (
              <AudienceCard key={audience.id} audience={audience} />
            ))}
            <ContactCard />
          </div>
        </Container>
      </section>
      <CallToAction />
    </>
  )
}
