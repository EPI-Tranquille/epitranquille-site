import Image from 'next/image'
import Link from 'next/link'

import { AppStoreLink } from '@/components/AppStoreLink'
import { Container } from '@/components/Container'
import { BrowserFrame, PhoneMockup } from '@/components/DeviceFrames'
import { GooglePlayLink } from '@/components/GooglePlayLink'
import screenshotMobile from '@/images/mobile/hero.jpg'
import screenshotWeb from '@/images/screenshots/tableau_de_bord.jpeg'

const signupUrl = 'https://app.epitranquille.com/signup/'

const mobileAlt =
  "Tableau de bord de l'application mobile EPI Tranquille : prochain contrôle, registre PDF et état du parc EPI"

function ArrowRightIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.5 12h15m0 0-6-6m6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CheckIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="m5 10.5 3 3 7-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Hero() {
  return (
    <section className="overflow-hidden border-b border-green-100 bg-[#f6fbf8]">
      <Container className="flex flex-col items-center pt-6 text-center sm:pt-16 lg:pt-20">
        <Link
          href="/partenaires"
          className="group inline-flex items-center gap-2 rounded-full border border-green-200 bg-white py-1.5 pr-3.5 pl-1.5 text-sm text-green-950 transition-colors hover:border-green-300"
        >
          <span className="bg-primary rounded-full px-2.5 py-0.5 text-xs font-bold text-green-950">
            Partenaires
          </span>
          <span className="sm:hidden">Tarifs préférentiels</span>
          <span className="hidden sm:inline">
            Bénéficiez de tarifs préférentiels
          </span>
          <ArrowRightIcon className="h-4 w-4 flex-none transition-transform group-hover:translate-x-0.5" />
        </Link>

        <h1 className="mt-5 max-w-4xl text-[2.375rem] leading-[1.06] font-bold tracking-[-0.035em] text-gray-950 sm:mt-7 sm:text-[3.5rem] lg:text-[4rem] lg:leading-[1.04]">
          Votre registre EPI,
          <br className="hidden sm:inline" /> enfin tranquille.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-gray-600 sm:mt-6 sm:text-xl sm:leading-relaxed">
          Le logiciel de gestion des EPI conçu spécifiquement pour l'escalade,
          le canyoning, l'alpinisme, la spéléo et la via ferrata. Sur le web et
          dans votre poche.
        </p>

        {/* Desktop and tablet: web sign-up first, mobile app second. */}
        <div className="mt-8 hidden flex-wrap justify-center gap-3 sm:flex">
          <Link
            href={signupUrl}
            className="bg-primary rounded-full px-6 py-3.5 text-base font-bold text-green-950 transition-colors hover:bg-green-400"
          >
            Commencer gratuitement
          </Link>
          <Link
            href="#essai-gratuit"
            className="rounded-full border border-gray-300 bg-white px-6 py-3.5 text-base font-semibold text-gray-900 transition-colors hover:border-gray-400"
          >
            Télécharger l'app mobile
          </Link>
        </div>

        {/* Phone: the app download is the main action, the web is a discreet
            fallback. */}
        <div className="mt-6 grid w-full max-w-sm grid-cols-2 gap-3 sm:hidden">
          <AppStoreLink />
          <GooglePlayLink />
        </div>
        <Link
          href={signupUrl}
          className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gray-700 underline decoration-gray-300 underline-offset-4 sm:hidden"
        >
          Ou commencer sur le web
          <ArrowRightIcon className="h-3.5 w-3.5 flex-none" />
        </Link>

        <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-gray-600">
          <li className="flex items-center gap-1.5">
            <CheckIcon className="h-4 w-4 flex-none text-green-700" />
            Gratuit jusqu'à 50 EPI
          </li>
          <li className="flex items-center gap-1.5">
            <CheckIcon className="h-4 w-4 flex-none text-green-700" />
            Conçu selon la norme NF S72-701
          </li>
        </ul>

        {/* Phone: the app screenshot peeks above the fold. */}
        <PhoneMockup cropped className="mt-8 h-[26rem] w-[15.5rem] sm:hidden">
          <Image
            src={screenshotMobile}
            alt={mobileAlt}
            sizes="15rem"
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full"
          />
        </PhoneMockup>

        {/* Desktop and tablet: web app with the mobile app on top. */}
        <div className="relative mt-14 hidden w-full max-w-5xl sm:block">
          <BrowserFrame className="rounded-b-none border-b-0">
            <div className="aspect-2/1 overflow-hidden">
              <Image
                src={screenshotWeb}
                alt="Tableau de bord de l'application web EPI Tranquille : état du parc EPI et prochain contrôle"
                sizes="(min-width: 1024px) 64rem, 100vw"
                loading="eager"
                fetchPriority="high"
                className="h-full w-full object-cover object-top-left"
              />
            </div>
          </BrowserFrame>
          <PhoneMockup
            cropped
            className="absolute right-4 bottom-0 h-[22rem] w-44 lg:-right-9 lg:h-[28rem] lg:w-56"
          >
            <Image
              src={screenshotMobile}
              alt=""
              sizes="14rem"
              className="h-auto w-full"
            />
          </PhoneMockup>
        </div>
      </Container>
    </section>
  )
}
