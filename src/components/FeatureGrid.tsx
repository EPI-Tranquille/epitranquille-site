import Image from 'next/image'

import { Container } from '@/components/Container'
import { PhoneMockup } from '@/components/DeviceFrames'
import screenshotMobileAlertes from '@/images/mobile/alertes.jpg'
import screenshotWebLoans from '@/images/screenshots/loans.jpeg'

const textCards = [
  {
    title: 'Hors connexion',
    description:
      "Registre PDF, fiches et contrôles consultables sans réseau, au fond du canyon depuis l'app mobile.",
  },
  {
    title: 'Import Excel',
    description:
      'Reprenez votre tableau actuel en quelques minutes, sans ressaisie.',
  },
]

/** Secondary features as a bento grid. */
export function FeatureGrid() {
  return (
    <section aria-labelledby="feature-grid-title" className="py-16 sm:py-28">
      <Container>
        <h2
          id="feature-grid-title"
          className="text-[1.875rem] leading-tight font-bold tracking-[-0.03em] text-gray-950 sm:text-center sm:text-5xl sm:leading-[1.1]"
        >
          Tout ce qu'il faut.
          <br /> Rien d'inutile.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 sm:gap-5 lg:grid-cols-3">
          <div className="h-[21.25rem] overflow-hidden rounded-3xl border border-green-100 bg-[#f1fbf5] pt-8 pl-8 lg:col-span-2">
            <h3 className="text-[1.375rem] font-semibold text-gray-950">
              Prêts et sorties
            </h3>
            <p className="mt-2 pr-8 text-base text-gray-600">
              Qui a pris quel baudrier, pour quelle sortie, et quand il revient.
            </p>
            <Image
              src={screenshotWebLoans}
              alt="Détail d'une sortie « Sortie falaise — initiation adultes » : dates de sortie et de retour, responsable de la sortie et liste des EPI emportés."
              sizes="52rem"
              className="mt-6 h-auto w-[52rem] max-w-none rounded-tl-xl border border-green-100"
            />
          </div>

          <div className="flex h-[21.25rem] flex-col items-center overflow-hidden rounded-3xl bg-gray-100 px-8 pt-8 text-center">
            <h3 className="text-[1.375rem] font-semibold text-gray-950">
              Alertes
            </h3>
            <p className="mt-2 text-base text-gray-600">
              Avant chaque contrôle ou expiration.
            </p>
            <PhoneMockup className="mt-6 w-[12.5rem] flex-none">
              <Image
                src={screenshotMobileAlertes}
                alt="Réglage des alertes avant l'expiration d'un EPI ou le contrôle périodique du parc dans l'application mobile."
                sizes="12rem"
                className="h-auto w-full"
              />
            </PhoneMockup>
          </div>

          {textCards.map((card) => (
            <div key={card.title} className="rounded-3xl bg-gray-100 p-8">
              <h3 className="text-[1.375rem] font-semibold text-gray-950">
                {card.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-gray-600">
                {card.description}
              </p>
            </div>
          ))}

          <div className="rounded-3xl bg-gray-950 p-8">
            <h3 className="text-[1.375rem] font-semibold text-white">
              Plusieurs parcs
            </h3>
            <p className="mt-2 text-base leading-relaxed text-gray-300">
              Un parc par club, par site ou par activité, et une équipe qui
              partage le même registre.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
