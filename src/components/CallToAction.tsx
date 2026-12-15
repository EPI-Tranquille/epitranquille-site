import Image from 'next/image'
import Link from 'next/link'

import { AppStoreLink } from '@/components/AppStoreLink'
import { Container } from '@/components/Container'
import { PhoneMockup } from '@/components/DeviceFrames'
import { GooglePlayLink } from '@/components/GooglePlayLink'
import appDownloadQr from '@/images/app-download-qr.svg'
import screenshotMobileRegistre from '@/images/mobile/registre.jpg'
import screenshotWebTableauDeBord from '@/images/screenshots/tableau_de_bord.jpeg'

const signupUrl = 'https://app.epitranquille.com/signup/'

// Wider, flatter store badges than the default ones.
const storeBadgeClassName = 'py-1! md:w-48!'

function Eyebrow({
  className,
  children,
}: {
  className: string
  children: React.ReactNode
}) {
  return (
    <p className={`text-xs font-bold tracking-[0.15em] uppercase ${className}`}>
      {children}
    </p>
  )
}

/**
 * Closing call to action: one card for the web app, one for the mobile app.
 * Target of the hero's "Télécharger l'app mobile" button (#essai-gratuit).
 * On phones the mobile card comes first and screenshots are left out.
 */
export function CallToAction() {
  return (
    <section
      id="essai-gratuit"
      aria-labelledby="essai-gratuit-title"
      className="py-16 sm:py-24"
    >
      <Container>
        <div className="sm:text-center">
          <h2
            id="essai-gratuit-title"
            className="text-[2rem] leading-tight font-bold tracking-[-0.03em] text-gray-950 sm:text-[2.75rem] sm:leading-[1.1]"
          >
            Commencez aujourd'hui, gratuitement.
          </h2>
          <p className="mt-3 text-base text-gray-600 sm:text-lg">
            Créer un compte prend 1 minute. Ensuite, votre registre vous suit
            partout.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 md:grid-cols-2 md:gap-5">
          {/* Web app */}
          <div className="overflow-hidden rounded-3xl border border-green-100 bg-[#f1fbf5] p-6 md:h-[26rem] md:pr-0 md:pb-0 lg:p-8 lg:pr-0 lg:pb-0">
            <Eyebrow className="text-green-800">Au bureau</Eyebrow>
            <h3 className="mt-2 text-[1.375rem] font-semibold text-gray-950 sm:text-[1.625rem]">
              Sur le web
            </h3>
            <p className="mt-2 text-[0.9375rem] text-gray-600 md:pr-8 lg:text-base">
              Import Excel, contrôles par lot, utilisateurs et registre PDF.
            </p>
            <Link
              href={signupUrl}
              className="bg-primary mt-5 inline-block rounded-full px-5 py-3 text-[0.9375rem] font-bold text-green-950 transition-colors hover:bg-green-400"
            >
              Créer mon compte gratuit
            </Link>
            <Image
              src={screenshotWebTableauDeBord}
              alt="Tableau de bord de l'application web EPI Tranquille"
              sizes="40rem"
              className="mt-7 hidden h-auto w-[40rem] max-w-none rounded-tl-xl border border-green-100 md:block"
            />
          </div>

          {/* Mobile app: first on phones. */}
          <div className="order-first flex gap-6 overflow-hidden rounded-3xl bg-gray-950 p-6 md:order-none md:h-[26rem] md:pb-0 lg:p-8 lg:pb-0">
            <div className="min-w-0 flex-1 md:pb-6 lg:pb-8">
              <Eyebrow className="text-green-400">Sur le terrain</Eyebrow>
              <h3 className="mt-2 text-[1.375rem] font-semibold text-white sm:text-[1.625rem]">
                Sur votre téléphone
              </h3>
              <p className="mt-2 text-[0.9375rem] text-gray-300 lg:text-base">
                Scan, contrôles et registre consultable sans réseau.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 md:flex md:flex-col md:items-start">
                <AppStoreLink color="white" className={storeBadgeClassName} />
                <GooglePlayLink color="white" className={storeBadgeClassName} />
              </div>
              <div className="mt-5 hidden items-center gap-3 md:flex">
                <Image
                  src={appDownloadQr}
                  alt="QR code pour installer l'application mobile EPI Tranquille"
                  className="h-20 w-20 rounded-lg"
                />
                <p className="text-sm leading-snug text-gray-300">
                  Ou scannez
                  <br />
                  pour installer
                </p>
              </div>
            </div>
            <PhoneMockup
              cropped
              className="hidden h-[22.5rem] w-48 flex-none self-end lg:block"
            >
              <Image
                src={screenshotMobileRegistre}
                alt="Registre EPI sur l'application mobile : liste des EPI avec leur statut et leur emplacement."
                sizes="12rem"
                className="h-auto w-full"
              />
            </PhoneMockup>
          </div>
        </div>
      </Container>
    </section>
  )
}
