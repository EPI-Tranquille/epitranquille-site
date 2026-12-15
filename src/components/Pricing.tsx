'use client'

import { Disclosure, DisclosureButton } from '@headlessui/react'
import clsx from 'clsx'
import { useState } from 'react'

import { Container } from '@/components/Container'
import { Logomark } from '@/components/Logo'
import { SegmentedSwitch } from '@/components/SegmentedSwitch'
import { whatsappUrl } from '@/config/links'

const plans = [
  {
    name: 'Basique',
    featured: false,
    price: { Monthly: 'Gratuit', Annually: 'Gratuit' },
    description:
      "Idéal pour gérer son parc en tant que particulier/indépendant avec très peu d'EPI.",
    button: {
      label: "S'inscrire gratuitement",
      href: 'https://app.epitranquille.com/signup/',
    },
    features: [
      'Gestion du registre',
      'Export du registre en PDF',
      "Base de données d'EPI",
      '50 EPI',
      '1 parc EPI',
      '1 utilisateur / parc',
    ],
    logomarkClassName: 'fill-gray-300',
  },
  {
    name: 'Indépendant',
    featured: false,
    price: { Monthly: '5 €', Annually: '54 €' },
    description:
      'Parfait pour les indépendants qui veulent gérer leur parc EPI de manière simple.',
    button: {
      label: "S'inscrire",
      href: 'https://app.epitranquille.com/signup/',
    },
    features: [
      'Gestion du registre',
      'Export du registre en PDF',
      "Base de données d'EPI",
      '250 EPI',
      '2 parcs EPI',
      '2 utilisateurs / parc',
      "Import d'un registre existant",
      'Alertes EPI et contrôles',
    ],
    logomarkClassName: 'fill-gray-500',
  },
  {
    name: 'Premium',
    featured: true,
    price: { Monthly: '13 €', Annually: '140 €' },
    description:
      "Adapté pour les bureaux, les clubs et les indépendants avec plus d'EPI.",
    button: {
      label: "S'inscrire",
      href: 'https://app.epitranquille.com/signup/',
    },
    features: [
      'Gestion du registre',
      'Export du registre en PDF',
      "Base de données d'EPI",
      '500 EPI',
      '5 parcs EPI',
      '5 utilisateurs / parc',
      "Import d'un registre existant",
      'Alertes EPI et contrôles',
      'Paramétrage des alertes',
      "Gestion des prêts d'EPI",
      'Support prioritaire e-mail',
    ],
    logomarkClassName: 'fill-primary',
  },
  {
    name: 'Entreprise',
    featured: false,
    price: { Monthly: '50 €', Annually: '540 €' },
    description:
      "À destination des salles d'escalade, des collectivités ou des gros clubs.",
    button: {
      label: "S'inscrire",
      href: 'https://app.epitranquille.com/signup/',
    },
    features: [
      'Gestion du registre',
      'Export du registre en PDF',
      "Base de données d'EPI",
      '2000 EPI',
      'Parcs EPI illimités',
      '10 utilisateurs / parc',
      "Import d'un registre existant",
      'Alertes EPI et contrôles',
      'Paramétrage des alertes',
      "Gestion des prêts d'EPI",
      "Aide à l'import",
      'Support prioritaire e-mail et téléphone',
    ],
    logomarkClassName: 'fill-yellow-500',
  },
]

function CheckIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M9.307 12.248a.75.75 0 1 0-1.114 1.004l1.114-1.004ZM11 15.25l-.557.502a.75.75 0 0 0 1.15-.043L11 15.25Zm4.844-5.041a.75.75 0 0 0-1.188-.918l1.188.918Zm-7.651 3.043 2.25 2.5 1.114-1.004-2.25-2.5-1.114 1.004Zm3.4 2.457 4.25-5.5-1.187-.918-4.25 5.5 1.188.918Z"
        fill="currentColor"
      />
      <circle
        cx="12"
        cy="12"
        r="8.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronDownIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Plan({
  name,
  price,
  description,
  button,
  features,
  activePeriod,
  logomarkClassName,
  featured = false,
}: {
  name: string
  price: {
    Monthly: string
    Annually: string
  }
  description: string
  button: {
    label: string
    href: string
  }
  features: Array<string>
  activePeriod: 'Monthly' | 'Annually'
  logomarkClassName?: string
  featured?: boolean
}) {
  return (
    <section
      className={clsx(
        'flex flex-col overflow-hidden rounded-3xl p-6 sm:p-7',
        featured
          ? 'order-first bg-gray-950 lg:order-0'
          : 'border border-gray-200 bg-white',
      )}
    >
      <h3
        className={clsx(
          'flex items-center text-lg font-bold tracking-tight',
          featured ? 'text-white' : 'text-gray-950',
        )}
      >
        <Logomark className={clsx('h-6 w-6 flex-none', logomarkClassName)} />
        <span className="ml-4">{name}</span>
      </h3>
      <p
        className={clsx(
          'relative mt-5 flex text-4xl font-bold tracking-[-0.03em]',
          featured ? 'text-white' : 'text-gray-950',
        )}
      >
        {price.Monthly === price.Annually ? (
          price.Monthly
        ) : (
          <>
            <span
              aria-hidden={activePeriod === 'Annually'}
              className={clsx(
                'transition duration-300',
                activePeriod === 'Annually' &&
                  'pointer-events-none translate-x-6 select-none opacity-0',
              )}
            >
              {price.Monthly}
            </span>
            <span
              aria-hidden={activePeriod === 'Monthly'}
              className={clsx(
                'absolute left-0 top-0 transition duration-300',
                activePeriod === 'Monthly' &&
                  'pointer-events-none -translate-x-6 select-none opacity-0',
              )}
            >
              {price.Annually}
            </span>
          </>
        )}
      </p>
      <p
        className={clsx(
          'mt-3 text-[0.9375rem] leading-relaxed',
          featured ? 'text-gray-300' : 'text-gray-600',
        )}
      >
        {description}
      </p>
      <Disclosure as="div" className="order-last mt-3 sm:mt-6" defaultOpen={false}>
        {({ open }) => (
          <>
            <DisclosureButton
              className={clsx(
                'flex w-full items-center justify-between py-2 text-left text-sm font-semibold lg:hidden',
                featured ? 'text-white' : 'text-gray-900',
              )}
            >
              <span>
                {open ? 'Masquer les fonctionnalités' : 'Voir les fonctionnalités'}
              </span>
              <ChevronDownIcon
                className={clsx(
                  'h-5 w-5 flex-none transition-transform',
                  open && 'rotate-180',
                )}
              />
            </DisclosureButton>
            <ul
              role="list"
              className={clsx(
                '-my-2 divide-y text-sm',
                featured
                  ? 'divide-white/10 text-gray-300'
                  : 'divide-gray-200 text-gray-700',
                open ? 'block' : 'hidden',
                'lg:block',
              )}
            >
              {features.map((feature) => (
                <li key={feature} className="flex py-2">
                  <CheckIcon className="h-6 w-6 flex-none text-primary" />
                  <span className="ml-4">{feature}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </Disclosure>
      <a
        href={button.href}
        className={clsx(
          'mt-6 rounded-full px-5 py-3 text-center text-[0.9375rem] font-bold transition-colors',
          featured
            ? 'bg-primary text-green-950 hover:bg-green-400'
            : 'bg-gray-950 text-white hover:bg-gray-800',
        )}
      >
        {button.label}
      </a>
    </section>
  )
}

const periodOptions = [
  { value: 'Monthly', label: 'Mensuel' },
  {
    value: 'Annually',
    label: (
      <>
        Annuel{' '}
        <span className="ml-1 rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-green-950">
          -10 %
        </span>
      </>
    ),
  },
] as const

export default function Pricing() {
  let [activePeriod, setActivePeriod] = useState<'Monthly' | 'Annually'>(
    'Monthly',
  )

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="bg-[#f6fbf8] py-16 sm:py-28"
    >
      <Container>
        <div className="mx-auto max-w-3xl sm:text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-green-700 uppercase">
            Tarifs
          </p>
          <h2
            id="pricing-title"
            className="mt-4 text-[1.875rem] leading-tight font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl sm:leading-[1.1]"
          >
            Gratuit pour démarrer.
            <br />
            <span className="text-gray-400">Évolutif ensuite.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            Que vous soyez un particulier, un indépendant, une association, une
            collectivité ou une structure plus importante nous avons le tarif
            qu'il vous faut.
          </p>
        </div>

        <div className="mt-8 flex sm:mt-10 sm:justify-center">
          <SegmentedSwitch
            value={activePeriod}
            options={periodOptions}
            onChange={setActivePeriod}
          />
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <Plan key={plan.name} {...plan} activePeriod={activePeriod} />
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-6 rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xl font-bold tracking-tight text-gray-950">
              Besoin d'une offre sur mesure ?
            </p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-gray-600">
              Vous ne trouvez pas le tarif qui vous convient ? Vous voulez plus
              d'EPI mais pas forcément autant de parcs ou d'utilisateurs ? Pas
              de problème nous pouvons faire une offre sur mesure pour vous.
            </p>
          </div>
          <div className="flex flex-none flex-wrap gap-3">
            <a
              href="mailto:contact@epitranquille.com"
              className="rounded-full bg-gray-950 px-5 py-3 text-[0.9375rem] font-bold text-white transition-colors hover:bg-gray-800"
            >
              Demander un devis
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-gray-300 bg-white px-5 py-3 text-[0.9375rem] font-semibold text-gray-900 transition-colors hover:border-gray-400"
            >
              Nous écrire sur WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
