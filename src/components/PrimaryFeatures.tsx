'use client'

import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'
import clsx from 'clsx'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import { CircleBackground } from '@/components/CircleBackground'
import { Container } from '@/components/Container'
import { PhoneFrame } from '@/components/PhoneFrame'
import screenshotDashboard from '@/images/mobile/dashboard.jpg'
import screenshotIdentifierPhoto from '@/images/mobile/identifier-photo.jpg'
import screenshotAjouter from '@/images/mobile/ajouter.jpg'
import screenshotRegistre from '@/images/mobile/registre.jpg'
import screenshotExportPdf from '@/images/mobile/export-pdf.jpg'
import screenshotAlertes from '@/images/mobile/alertes.jpg'
import screenshotControles from '@/images/mobile/controles.jpg'
import screenshotHorsConnexion from '@/images/mobile/hors-connexion.jpg'

const features = [
  {
    name: 'Tableau de bord',
    description:
      "Visualisez en un coup d'œil l'état de votre parc EPI, la date de votre prochain contrôle et téléchargez votre registre PDF.",
    image: screenshotDashboard,
    alt: "Tableau de bord de l'application mobile EPI Tranquille : compte à rebours avant le prochain contrôle, registre PDF et état du parc EPI.",
  },
  {
    name: 'Identifier par photo',
    description:
      'Photographiez votre EPI pour identifier automatiquement le produit pendant que vous scannez son numéro de série, QR Code ou datamatrix.',
    image: screenshotIdentifierPhoto,
    alt: "Scan de l'étiquette d'un mousqueton dans l'application mobile pour identifier l'EPI et lire son numéro de série.",
  },
  {
    name: 'Ajouter un EPI rapidement',
    description:
      'Choisissez le modèle dans le catalogue et ajoutez un EPI à votre registre en quelques secondes, grâce aux informations pré-remplies.',
    image: screenshotAjouter,
    alt: "Choix du modèle d'un EPI dans le catalogue de l'application mobile, par catégorie et fabricant, pour pré-remplir ses informations.",
  },
  {
    name: 'Registre complet',
    description:
      'Retrouvez tous vos EPI, leur statut et leur emplacement, toujours à jour dans votre poche.',
    image: screenshotRegistre,
    alt: 'Registre EPI sur mobile : liste des EPI avec leur statut et leur emplacement.',
  },
  {
    name: 'Export PDF',
    description:
      'Exportez votre registre EPI en PDF et consultez-le à tout moment, même hors-connexion.',
    image: screenshotExportPdf,
    alt: "Export du registre EPI en PDF depuis l'application mobile, consultable hors connexion.",
  },
  {
    name: 'Alertes personnalisables',
    description:
      "Choisissez comment et quand être alerté·e avant l'expiration d'EPI ou le contrôle de votre parc.",
    image: screenshotAlertes,
    alt: "Réglage des alertes avant l'expiration d'un EPI ou le contrôle périodique du parc dans l'application mobile.",
  },
  {
    name: 'Historique des contrôles',
    description:
      'Retrouvez l’historique complet de chaque EPI : fabrication, achat, mise en service et chaque contrôle avec sa date, son auteur·e et son statut.',
    image: screenshotControles,
    alt: "Historique d'un EPI sur mobile : dates de fabrication, d'achat, de mise en service et contrôles avec leur auteur·e et leur statut.",
  },
  {
    name: 'Mode hors-connexion',
    description:
      'Votre registre reste consultable même sans réseau : accéder aux registre PDF, aux fiches EPI et aux contrôles.',
    image: screenshotHorsConnexion,
    alt: "Mode hors connexion de l'application mobile : registre PDF, fiches EPI et contrôles consultables sans réseau.",
  },
]

export function PrimaryFeatures() {
  let [tabOrientation, setTabOrientation] = useState<'horizontal' | 'vertical'>(
    'horizontal',
  )

  useEffect(() => {
    let lgMediaQuery = window.matchMedia('(min-width: 1024px)')

    function onMediaQueryChange({ matches }: { matches: boolean }) {
      setTabOrientation(matches ? 'vertical' : 'horizontal')
    }

    onMediaQueryChange(lgMediaQuery)
    lgMediaQuery.addEventListener('change', onMediaQueryChange)

    return () => {
      lgMediaQuery.removeEventListener('change', onMediaQueryChange)
    }
  }, [])

  return (
    <section
      id="features"
      aria-label="Fonctionnalités de l'application mobile EPI Tranquille"
      className="relative overflow-hidden bg-gray-900 pt-12 pb-20 sm:py-32"
    >
      <Container className="relative">
        <div className="max-w-2xl md:mx-auto md:text-center lg:mx-0 lg:max-w-3xl xl:max-w-none">
          <h2 className="text-3xl font-medium tracking-tight text-white">
            Votre registre EPI, dans votre poche
          </h2>
          <p className="mt-2 text-lg text-gray-400">
            L'application mobile vous accompagne sur le terrain : ajoutez,
            identifiez et contrôlez vos EPI en quelques secondes. Consultez
            votre registre même hors connexion.
          </p>
        </div>

        <TabGroup
          className="mt-16 grid grid-cols-1 items-center gap-y-2 pt-10 sm:gap-y-6 md:mt-20 lg:grid-cols-12 lg:pt-0"
          vertical={tabOrientation === 'vertical'}
        >
          {({ selectedIndex }) => (
            <>
              <div className="-mx-4 flex overflow-x-auto pb-4 sm:mx-0 sm:overflow-visible sm:pb-0 lg:col-span-5">
                <TabList className="relative z-10 flex gap-x-4 px-4 whitespace-nowrap sm:mx-auto sm:px-0 lg:mx-0 lg:block lg:gap-x-0 lg:gap-y-1 lg:whitespace-normal">
                  {features.map((feature, featureIndex) => (
                    <div
                      key={feature.name}
                      className={clsx(
                        'group relative rounded-full px-4 py-1 lg:rounded-l-xl lg:rounded-r-none lg:p-6',
                        selectedIndex === featureIndex
                          ? 'bg-white lg:bg-white/10 lg:ring-1 lg:ring-white/10 lg:ring-inset'
                          : 'hover:bg-white/10 lg:hover:bg-white/5',
                      )}
                    >
                      <h3>
                        <Tab
                          className={clsx(
                            'font-display text-lg data-selected:not-data-focus:outline-hidden',
                            selectedIndex === featureIndex
                              ? 'text-primary lg:text-white'
                              : 'text-green-100 hover:text-white lg:text-white',
                          )}
                        >
                          <span className="absolute inset-0 rounded-full lg:rounded-l-xl lg:rounded-r-none" />
                          {feature.name}
                        </Tab>
                      </h3>
                      <p
                        className={clsx(
                          'mt-2 hidden text-sm lg:block',
                          selectedIndex === featureIndex
                            ? 'text-white'
                            : 'text-green-100 group-hover:text-white',
                        )}
                      >
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </TabList>
              </div>
              <div className="relative col-span-7">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <CircleBackground
                    color="#08c770"
                    className="animate-spin-slower"
                  />
                </div>
                <TabPanels>
                  {features.map((feature) => (
                    <TabPanel
                      key={feature.name}
                      unmount={false}
                      className="relative mx-auto max-w-[366px]"
                    >
                      <div className="relative sm:px-6 lg:hidden">
                        <p className="relative mx-auto max-w-2xl text-base text-white sm:text-center">
                          {feature.description}
                        </p>
                      </div>
                      <PhoneFrame className="relative z-10 mx-auto mt-6 w-full max-w-[366px] lg:mt-0">
                        <Image
                          src={feature.image}
                          alt={feature.alt}
                          className="h-full w-full object-cover"
                          sizes="366px"
                        />
                      </PhoneFrame>
                    </TabPanel>
                  ))}
                </TabPanels>
              </div>
            </>
          )}
        </TabGroup>
      </Container>
    </section>
  )
}
