import Link from 'next/link'

import { CallToAction } from '@/components/CallToAction'
import { Container } from '@/components/Container'
import { normeNfS72701Url } from '@/config/links'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/seo'
import { type Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pour qui est fait EPI Tranquille ?',
  description:
    "Registre EPI sur mesure pour les encadrant·es d'escalade, canyoning, alpinisme, spéléologie et via ferrata (BE, DEJEPS, DESJEPS, CQP, guides), les clubs, salles d'escalade, collectivités, universités, SUAPS et organismes de secours (PGHM, CRS Montagne, SDIS). Conçu selon la norme NF S72-701.",
  alternates: {
    canonical: '/pour-qui',
  },
}

type IconProps = React.ComponentPropsWithoutRef<'svg'>

function OutlineIcon({ d, ...props }: IconProps & { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const icons = {
  instructor:
    'M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z',
  mountain: 'M2.25 20.25 9 7.5l4.5 8.25 2.25-3.75 6 8.25H2.25ZM9 7.5l1.5 2.75',
  club: 'M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z',
  institution:
    'M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z',
  university:
    'M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5',
  rescue:
    'M12 3l7.5 3v5.25c0 4.5-3.15 8.4-7.5 9.75-4.35-1.35-7.5-5.25-7.5-9.75V6L12 3ZM12 8.25v6M9 11.25h6',
  park: 'M12 2.25 17.25 9.75h-3l4.5 6.75H5.25l4.5-6.75h-3L12 2.25ZM12 16.5v5.25',
  check: 'm4.5 12.75 6 6 9-13.5',
  arrow: 'M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3',
}

type Audience = {
  id: string
  name: string
  icon: keyof typeof icons
  tags: string[]
  pain: string
  benefit: string
}

const audiences: Audience[] = [
  {
    id: 'moniteurs',
    name: 'Moniteur·rices et encadrant·es diplômé·es',
    icon: 'instructor',
    tags: [
      'BE, DEJEPS, DESJEPS, CQP',
      'Escalade',
      'Canyoning',
      'Spéléologie',
      'Via ferrata',
    ],
    pain: 'Vous tenez votre registre EPI sur un tableur, vous perdez du temps à recopier les numéros de série et date de fabrication ? Vous trouvez que gérer un registre EPI est une corvée ? À la fin de saison vous perdez du temps à tout contrôler ?',
    benefit:
      "Ajoutez vos EPI en quelques clics depuis notre base de données, scannez les numéros de série, accélérez le contrôle de vos EPI via l'application mobile et exportez votre registre en PDF en cas de contrôle sur le terrain.",
  },
  {
    id: 'guides',
    name: 'Guides de haute montagne',
    icon: 'mountain',
    tags: ['Alpinisme', 'Cascade de glace', 'Ski de randonnée'],
    pain: 'Piolets, broches à glace et crampons sont aussi des EPI !',
    benefit:
      "Nous avons pensé à tout, la base de données EPI Tranquille contient aussi le matos d'alpinisme. Vous pouvez même ajouter les DVA pour leur suivi.",
  },
  {
    id: 'clubs',
    name: 'Clubs et salles d’escalade',
    icon: 'club',
    tags: ['Structures associatives', 'Salles commerciales'],
    pain: 'Plusieurs bénévoles ou salarié·es interviennent sur le parc EPI, le volume de matériel est important, et centraliser les contrôles devient vite compliqué. Le suivi des EPI est difficile à effectuer entre chaque sortie club ?',
    benefit:
      "Invitez plusieurs utilisateurs à gérer un même parc EPI, contrôlez par lot en quelques minutes, et démarrez rapidement grâce à l'import de votre registre Excel existant. Consignez les prêts et retours des EPI de votre club après chaque sortie : vous avez ainsi un historique précis de l'utilisation de chaque EPI.",
  },
  {
    id: 'collectivites',
    name: 'Collectivités et fédérations',
    icon: 'institution',
    tags: [
      'Bases de loisirs',
      'Collectivités territoriales',
      'Fédérations sportives',
    ],
    pain: "Plusieurs sites, plusieurs équipes, des audits réguliers à préparer : il vous faut une vision d'ensemble fiable sur l'intégralité de votre parc EPI.",
    benefit:
      "Gérez plusieurs parcs EPI illimités, un nombre d'utilisateurs élargi et bénéficiez d'un support prioritaire par e-mail et téléphone avec la formule Entreprise.",
  },
  {
    id: 'universites',
    name: 'Universités, écoles et SUAPS',
    icon: 'university',
    tags: [
      'SUAPS',
      'UFR STAPS',
      'Grandes écoles',
      'Lycées et sections sportives',
    ],
    pain: "Le matériel passe chaque semaine entre les mains de dizaines d'étudiant·es, les enseignant·es et vacataires se succèdent, et l'établissement doit pouvoir justifier à tout moment du suivi de ses EPI.",
    benefit:
      "Partagez un même parc EPI entre toute l'équipe pédagogique, tracez les prêts aux étudiant·es, contrôlez par lot avant chaque cycle et présentez un registre PDF à jour lors d'un audit ou d'un accident.",
  },
  {
    id: 'secours',
    name: 'Organismes de secours',
    icon: 'rescue',
    tags: ['PGHM', 'CRS Montagne', 'SDIS', 'GRIMP / SMO'],
    pain: "Cordes, harnais, descendeurs et brancards sont soumis à rude épreuve en intervention, partagés entre équipes et unités : la moindre faille de traçabilité n'est pas une option.",
    benefit:
      "Une fiche de vie pour chaque EPI avec l'historique de ses contrôles et de ses utilisations, des alertes avant chaque échéance, et un parc EPI par unité ou par centre pour garder une vision claire, même en rotation d'équipe.",
  },
  {
    id: 'pah',
    name: 'PAH — Parcours Acrobatiques en Hauteur et Via Ferrata',
    icon: 'park',
    tags: ['Accrobranche', 'Parcs aventure', 'Location de kits via ferrata'],
    pain: 'Baudriers, longes, poulies... vous devez contrôler des EPI chaque jour. Le matériel est beaucoup sollicité.',
    benefit:
      "Le contrôle par lot et les alertes de contrôle périodique paramétrables vous permettent de garder une longueur d'avance sur vos échéances, sans y passer vos journées.",
  },
]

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
                {audience.name.split(' — ')[0]}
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
