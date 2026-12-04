'use client'

import { Disclosure, DisclosureButton, Radio, RadioGroup } from '@headlessui/react'
import clsx from 'clsx'
import { useState } from 'react'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Logomark } from '@/components/Logo'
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
        'flex flex-col overflow-hidden rounded-3xl p-4 shadow-lg shadow-gray-900/5 sm:p-6',
        featured ? 'order-first bg-gray-900 lg:order-0' : 'bg-white',
      )}
    >
      <h3
        className={clsx(
          'flex items-center text-lg font-semibold sm:text-base',
          featured ? 'text-white' : 'text-gray-900',
        )}
      >
        <Logomark className={clsx('h-6 w-6 flex-none', logomarkClassName)} />
        <span className="ml-4">{name}</span>
      </h3>
      <p
        className={clsx(
          'relative mt-3 flex text-3xl tracking-tight sm:mt-5',
          featured ? 'text-white' : 'text-gray-900',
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
          'mt-3 text-sm',
          featured ? 'text-gray-300' : 'text-gray-700',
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
                  ? 'divide-gray-800 text-gray-300'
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
      <Button
        href={button.href}
        color={featured ? 'primary' : 'gray'}
        className="mt-6"
        aria-label={`Get started with the ${name} plan for ${price}`}
      >
        {button.label}
      </Button>
    </section>
  )
}

export default function Pricing() {
  let [activePeriod, setActivePeriod] = useState<'Monthly' | 'Annually'>(
    'Monthly',
  )

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="border-t border-gray-200 bg-gray-100 pt-12 pb-20 sm:py-32"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="pricing-title" className="section-title">
            Tarifs
          </h2>
          <p className="section-subtitle">
            Que vous soyez un particulier, un indépendant, une association, une
            collectivité ou une structure plus importante nous avons le tarif
            qu'il vous faut.
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <div className="relative">
            <RadioGroup
              value={activePeriod}
              onChange={setActivePeriod}
              className="grid grid-cols-2"
            >
              {[
                ['Monthly', 'Mensuellement'],
                ['Annually', 'Annuellement (-10%)'],
              ].map(([period, periodLabel]) => (
                <Radio
                  key={period}
                  value={period}
                  className={clsx(
                    'cursor-pointer border border-gray-300 px-[calc(--spacing(3)-1px)] py-[calc(--spacing(2)-1px)] text-center text-sm text-gray-700 transition-colors hover:border-gray-400 data-focus:outline-2 data-focus:outline-offset-2',
                    period === 'Monthly'
                      ? 'rounded-l-lg'
                      : '-ml-px rounded-r-lg',
                  )}
                >
                  {periodLabel}
                </Radio>
              ))}
            </RadioGroup>
            <div
              aria-hidden="true"
              className={clsx(
                'pointer-events-none absolute inset-0 z-10 grid grid-cols-2 overflow-hidden rounded-lg bg-primary transition-all duration-300',
                activePeriod === 'Monthly'
                  ? '[clip-path:inset(0_50%_0_0)]'
                  : '[clip-path:inset(0_0_0_calc(50%-1px))]',
              )}
            >
              {[
                ['Monthly', 'Mensuellement'],
                ['Annually', 'Annuellement (-10%)'],
              ].map(([period, periodLabel]) => (
                <div
                  key={period}
                  className={clsx(
                    'shrink-0 py-2 text-center text-sm font-semibold text-white',
                    period === 'Annually' && '-ml-px',
                  )}
                >
                  {periodLabel}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 grid grid-cols-1 items-start gap-x-8 gap-y-10 sm:mt-20 md:grid-cols-2 lg:max-w-none lg:grid-cols-4">
          {plans.map((plan) => (
            <Plan key={plan.name} {...plan} activePeriod={activePeriod} />
          ))}
        </div>

        <div className="mx-auto mt-20 max-w-2xl text-center">
          <p className="section-subtitle">
            Vous ne trouvez pas le tarif qui vous convient ? Vous voulez plus
            d'EPI mais pas forcément autant de parcs ou d'utilisateurs ? Pas de
            problème nous pouvons faire une offre sur mesure pour vous.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button
              href="mailto:contact@epitranquille.com"
              color="gray"
              size="lg"
              aria-label="Demander un devis"
            >
              Demander un devis
            </Button>
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              color="gray"
              size="lg"
            >
              Nous écrire sur WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
