'use client'

import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'
import clsx from 'clsx'
import Image, { type StaticImageData } from 'next/image'
import { useState } from 'react'

import { Container } from '@/components/Container'
import { BrowserFrame, PhoneMockup } from '@/components/DeviceFrames'
import screenshotMobileAjouter from '@/images/mobile/ajouter.jpg'
import screenshotMobileAlertes from '@/images/mobile/alertes.jpg'
import screenshotMobileControles from '@/images/mobile/controles.jpg'
import screenshotMobileDashboard from '@/images/mobile/dashboard.jpg'
import screenshotMobileExportPdf from '@/images/mobile/export-pdf.jpg'
import screenshotMobileHorsConnexion from '@/images/mobile/hors-connexion.jpg'
import screenshotMobileIdentifierPhoto from '@/images/mobile/identifier-photo.jpg'
import screenshotMobileRegistre from '@/images/mobile/registre.jpg'
import screenshotWebBdd from '@/images/screenshots/bdd.jpeg'
import screenshotWebControleDetaille from '@/images/screenshots/controle_detaille.jpeg'
import screenshotWebControleRapide from '@/images/screenshots/controle_rapide.jpeg'
import screenshotWebDetail from '@/images/screenshots/detail.jpeg'
import screenshotWebLoans from '@/images/screenshots/loans.jpeg'
import screenshotWebTableauDeBord from '@/images/screenshots/tableau_de_bord.jpeg'
import screenshotWebUtilisateurs from '@/images/screenshots/utilisateurs.jpeg'

type Feature = {
  title: string
  description: string
  /** `null` while the screenshot is not available yet. */
  image: StaticImageData | null
  alt: string
}

type Mode = 'web' | 'mobile'

const webFeatures: Feature[] = [
  {
    title: 'Tableau de bord',
    description:
      "Visualisez en un coup d'œil l'état de votre parc EPI et la date de votre prochaine inspection.",
    image: screenshotWebTableauDeBord,
    alt: "Tableau de bord de l'application web EPI Tranquille : compteurs du parc par état (56 EPI au total, 53 valides, 2 réformés, 1 à surveiller) et prochain contrôle prévu dans 2 mois.",
  },
  {
    title: 'Registre EPI',
    description:
      'Retrouvez tous vos EPI, leur statut, leur emplacement et leur prochaine échéance dans un registre toujours à jour.',
    // TODO: add the web screenshot of the register page.
    image: null,
    alt: "Registre EPI de l'application web : liste des EPI avec leur statut, leur emplacement et leur prochaine échéance.",
  },
  {
    title: 'Base de données',
    description:
      "Une base de données d'EPI à portée de clic afin d'accélérer la saisie de vos EPI.",
    image: screenshotWebBdd,
    alt: "Écran d'ajout d'un EPI : la recherche « grigri » dans la base de produits propose les modèles GRIGRI et GRIGRI+ de Petzl pour pré-remplir la fiche, ou l'ajout d'un EPI personnalisé.",
  },
  {
    title: 'Fiche détaillée',
    description:
      'Chaque EPI a sa propre fiche : historique complet (fabrication, achat, mise en service), caractéristiques, contrôles passés et documents associés.',
    image: screenshotWebDetail,
    alt: "Fiche d'un EPI (descendeur Petzl GRIGRI) : cycle de vie avec dernier contrôle, prochain contrôle et mise au rebut théorique, caractéristiques, historique de fabrication, d'achat et de mise en service, contrôles passés et notice associée.",
  },
  {
    title: 'Contrôle par lot',
    description:
      "Besoin d'inspecter un lot de plusieurs EPI rapidement ? C'est possible avec le contrôle par lot.",
    image: screenshotWebControleRapide,
    alt: "Registre EPI avec quatre harnais Béal AEROTEAM IV sélectionnés et la fenêtre d'inspection rapide ouverte : choix de l'état après contrôle (valide, à réparer, à surveiller, réformé, disparu) et commentaire commun.",
  },
  {
    title: 'Contrôle détaillé',
    description:
      'Pour un contrôle plus poussé, renseignez un commentaire par EPI et faites évoluer son statut (valide, réformé...) en toute traçabilité.',
    image: screenshotWebControleDetaille,
    alt: "Écran de contrôle détaillé de quatre harnais : date du contrôle, commentaires généraux, puis pour chaque EPI un état, un commentaire individuel et l'ajout de photos.",
  },
  {
    title: 'Utilisateurs',
    description:
      "Vous êtes plusieurs gestionnaires d'EPI dans un club ou une collectivité ? Vous effectuez les contrôles EPI d'un club en tant que moniteur·rice ? Invitez des personnes à rejoindre un parc EPI pour une gestion collaborative.",
    image: screenshotWebUtilisateurs,
    alt: 'Paramètres du parc, onglet Utilisateurs : liste des personnes ayant accès au parc avec leur rôle, et formulaire pour inviter un·e utilisateur·rice par e-mail en choisissant son rôle.',
  },
  {
    title: 'Gestion des prêts/sorties',
    description:
      'Vous louez du matériel pour des particuliers ? Vous organisez des sorties au sein de votre club ? Faites un suivi détaillé du matériel qui rentre et sort de votre parc EPI.',
    image: screenshotWebLoans,
    alt: "Détail d'une sortie « Sortie falaise — initiation adultes » : dates de sortie et de retour, responsable de la sortie et liste des 11 EPI emportés (corde, descendeurs, harnais…).",
  },
]

const mobileFeatures: Feature[] = [
  {
    title: 'Tableau de bord',
    description:
      "Visualisez en un coup d'œil l'état de votre parc EPI, la date de votre prochain contrôle et téléchargez votre registre PDF.",
    image: screenshotMobileDashboard,
    alt: "Tableau de bord de l'application mobile EPI Tranquille : compte à rebours avant le prochain contrôle, registre PDF et état du parc EPI.",
  },
  {
    title: 'Identifier par photo',
    description:
      'Photographiez votre EPI pour identifier automatiquement le produit pendant que vous scannez son numéro de série, QR Code ou datamatrix.',
    image: screenshotMobileIdentifierPhoto,
    alt: "Scan de l'étiquette d'un mousqueton dans l'application mobile pour identifier l'EPI et lire son numéro de série.",
  },
  {
    title: 'Ajouter un EPI rapidement',
    description:
      'Choisissez le modèle dans le catalogue et ajoutez un EPI à votre registre en quelques secondes, grâce aux informations pré-remplies.',
    image: screenshotMobileAjouter,
    alt: "Choix du modèle d'un EPI dans le catalogue de l'application mobile, par catégorie et fabricant, pour pré-remplir ses informations.",
  },
  {
    title: 'Registre complet',
    description:
      'Retrouvez tous vos EPI, leur statut et leur emplacement, toujours à jour dans votre poche.',
    image: screenshotMobileRegistre,
    alt: 'Registre EPI sur mobile : liste des EPI avec leur statut et leur emplacement.',
  },
  {
    title: 'Export PDF',
    description:
      'Exportez votre registre EPI en PDF et consultez-le à tout moment, même hors-connexion.',
    image: screenshotMobileExportPdf,
    alt: "Export du registre EPI en PDF depuis l'application mobile, consultable hors connexion.",
  },
  {
    title: 'Alertes personnalisables',
    description:
      "Choisissez comment et quand être alerté·e avant l'expiration d'EPI ou le contrôle de votre parc.",
    image: screenshotMobileAlertes,
    alt: "Réglage des alertes avant l'expiration d'un EPI ou le contrôle périodique du parc dans l'application mobile.",
  },
  {
    title: 'Historique de chaque EPI',
    description:
      'Retrouvez l’historique complet de chaque EPI : fabrication, achat, mise en service et chaque contrôle avec sa date, son auteur·e et son statut.',
    image: screenshotMobileControles,
    alt: "Historique d'un EPI sur mobile : dates de fabrication, d'achat, de mise en service et contrôles avec leur auteur·e et leur statut.",
  },
  {
    title: 'Mode hors-connexion',
    description:
      'Votre registre reste consultable même sans réseau : accéder aux registre PDF, aux fiches EPI et aux contrôles.',
    image: screenshotMobileHorsConnexion,
    alt: "Mode hors connexion de l'application mobile : registre PDF, fiches EPI et contrôles consultables sans réseau.",
  },
]

/** Screenshot of a feature, or a placeholder while it is not available. */
function Screenshot({
  feature,
  sizes,
  placeholderClassName,
}: {
  feature: Feature
  sizes: string
  placeholderClassName: string
}) {
  if (!feature.image) {
    return (
      <div
        role="img"
        aria-label={feature.alt}
        className={clsx(
          'flex items-center justify-center bg-gray-100 text-sm text-gray-500',
          placeholderClassName,
        )}
      >
        Capture à venir
      </div>
    )
  }

  return (
    <Image
      src={feature.image}
      alt={feature.alt}
      sizes={sizes}
      className="h-auto w-full"
    />
  )
}

function ChevronIcon({
  direction,
  ...props
}: React.ComponentPropsWithoutRef<'svg'> & { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d={direction === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ModeSwitch({
  mode,
  onChange,
}: {
  mode: Mode
  onChange: (mode: Mode) => void
}) {
  const options: { value: Mode; label: string }[] = [
    { value: 'web', label: 'Application web' },
    { value: 'mobile', label: 'Application mobile' },
  ]

  return (
    <div className="inline-flex gap-1 rounded-full bg-green-100/70 p-1.5">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={mode === option.value}
          onClick={() => onChange(option.value)}
          className={clsx(
            'rounded-full px-5 py-2.5 text-[0.9375rem] font-semibold transition-colors',
            mode === option.value
              ? 'bg-gray-950 text-white'
              : 'text-gray-700 hover:text-gray-950',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

function StepButton({
  direction,
  onClick,
}: {
  direction: 'left' | 'right'
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'left' ? 'Écran précédent' : 'Écran suivant'}
      className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-gray-300 bg-white text-gray-950 transition-colors hover:border-gray-400"
    >
      <ChevronIcon direction={direction} className="h-5 w-5" />
    </button>
  )
}

/** Tablet and desktop: pills right above the screenshot, arrows on its sides. */
function Explorer() {
  const [mode, setMode] = useState<Mode>('web')
  const [index, setIndex] = useState(0)
  const features = mode === 'web' ? webFeatures : mobileFeatures
  const current = features[index]

  function changeMode(next: Mode) {
    setMode(next)
    setIndex(0)
  }

  function step(delta: number) {
    setIndex((index + delta + features.length) % features.length)
  }

  return (
    <div className="mt-8 hidden flex-col items-center sm:flex">
      <ModeSwitch mode={mode} onChange={changeMode} />

      <TabGroup
        key={mode}
        selectedIndex={index}
        onChange={setIndex}
        className="flex w-full flex-col items-center"
      >
        <TabList className="mt-5 flex max-w-3xl flex-wrap justify-center gap-2">
          {features.map((feature) => (
            <Tab
              key={feature.title}
              className={clsx(
                'rounded-full border px-4 py-2 text-sm transition-colors focus:outline-none data-focus-visible:ring-2 data-focus-visible:ring-green-700',
                'data-selected:border-primary data-selected:bg-primary data-selected:font-semibold data-selected:text-green-950',
                'border-gray-300 bg-white text-gray-700 hover:border-gray-400',
              )}
            >
              {feature.title}
            </Tab>
          ))}
        </TabList>

        <p
          aria-live="polite"
          className="mt-6 min-h-14 max-w-2xl text-center text-[1.0625rem] leading-relaxed text-gray-600"
        >
          {current.description}
        </p>

        <div className="mt-6 flex w-full items-center justify-center gap-4 lg:gap-6">
          <StepButton direction="left" onClick={() => step(-1)} />
          <TabPanels className="flex min-h-[37rem] max-w-[57.5rem] flex-1 items-center justify-center">
            {features.map((feature) => (
              <TabPanel
                key={feature.title}
                className="w-full focus:outline-none"
              >
                {mode === 'web' ? (
                  <BrowserFrame>
                    <Screenshot
                      feature={feature}
                      sizes="(min-width: 1024px) 57.5rem, 80vw"
                      placeholderClassName="aspect-16/10"
                    />
                  </BrowserFrame>
                ) : (
                  <PhoneMockup className="mx-auto w-[17.5rem]">
                    <Screenshot
                      feature={feature}
                      sizes="17rem"
                      placeholderClassName="aspect-[9/19]"
                    />
                  </PhoneMockup>
                )}
              </TabPanel>
            ))}
          </TabPanels>
          <StepButton direction="right" onClick={() => step(1)} />
        </div>
        <p className="mt-5 text-sm text-gray-500" aria-hidden="true">
          {index + 1} / {features.length}
        </p>
      </TabGroup>
    </div>
  )
}

/** Phone: mobile screenshots as swipeable cards, caption under each one. */
function Carousel() {
  return (
    <div className="sm:hidden">
      <p className="mt-2 text-[0.9375rem] text-gray-600">
        Faites glisser pour voir chaque écran.
      </p>
      <ul className="-mx-4 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2">
        {mobileFeatures.map((feature) => (
          <li
            key={feature.title}
            className="w-[17.5rem] flex-none snap-center overflow-hidden rounded-3xl border border-green-100 bg-[#f6fbf8]"
          >
            <div className="flex h-[20.5rem] justify-center overflow-hidden pt-6">
              <PhoneMockup cropped className="h-fit w-[12.5rem] flex-none">
                <Screenshot
                  feature={feature}
                  sizes="12rem"
                  placeholderClassName="aspect-[9/19]"
                />
              </PhoneMockup>
            </div>
            <div className="border-t border-green-100 bg-white px-4.5 pt-4 pb-5">
              <h3 className="text-lg font-semibold text-gray-950">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm leading-snug text-gray-600">
                {feature.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function FeatureExplorer() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="bg-[#f6fbf8] py-12 sm:py-24"
    >
      <Container>
        <div className="sm:text-center">
          <h2
            id="features-title"
            className="text-[1.875rem] leading-tight font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl sm:leading-[1.1]"
          >
            Faites le tour de l'app.
          </h2>
          <p className="mt-3 hidden text-lg text-gray-600 sm:block">
            Au bureau sur le web, sur le terrain avec votre téléphone.
          </p>
        </div>
        <Explorer />
        <Carousel />
      </Container>
    </section>
  )
}
