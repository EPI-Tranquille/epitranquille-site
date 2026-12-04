import logo from '@/images/logos/logo_nobg_primary.svg'
import whatsappQr from '@/images/whatsapp-qr.svg'
import Image from 'next/image'

import { Container } from '@/components/Container'
import { whatsappUrl } from '@/config/links'
import { guidemate } from '@/lib/guidemate'
import { partners } from '@/lib/partners'
import { facebookUrl, instagramUrl } from '@/lib/seo'
import { youtubeChannelUrl } from '@/lib/tutorials'
import Link from 'next/link'
import { AppStoreLink } from './AppStoreLink'
import { GooglePlayLink } from './GooglePlayLink'

const navigation = {
  solutions: [
    { name: 'Fonctionnalités', href: '/#features' },
    { name: 'Tarifs', href: '/#pricing' },
    { name: 'Pour qui ?', href: '/pour-qui' },
    { name: 'FAQ', href: '/#faqs' },
  ],
  support: [
    { name: 'Registre EPI', href: '/blog/pourquoi-registre-epi-obligatoire' },
    { name: 'Gestion des EPI', href: '/blog/gestion-controle-epi' },
    { name: 'Durée de vie des EPI', href: '/blog/duree-de-vie-epi' },
    {
      name: 'Modèle de registre EPI Excel',
      href: '/blog/import-excel-vers-registre-numerique',
    },
    { name: 'Blog', href: '/blog' },
    { name: 'Tutoriels', href: '/tutoriels' },
  ],
  company: [
    { name: 'À propos', href: '/about' },
    { name: 'Partenaires', href: '/partenaires' },
    { name: 'Devenir partenaire', href: '/devenir-partenaire' },
    { name: 'Nous contacter', href: '/contact' },
  ],
  legal: [
    { name: "Conditions générales d'utilisation", href: '/cgu' },
    {
      name: 'Politique de confidentialité',
      href: '/politique-confidentialite',
    },
    { name: 'Politique de gestion des cookies', href: '/politique-cookies' },
    { name: 'Mentions légales', href: '/mentions-legales' },
  ],
  social: [
    {
      name: 'YouTube',
      href: youtubeChannelUrl,
      icon: (props: React.ComponentPropsWithoutRef<'svg'>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: instagramUrl,
      icon: (props: React.ComponentPropsWithoutRef<'svg'>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      href: whatsappUrl,
      icon: (props: React.ComponentPropsWithoutRef<'svg'>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: facebookUrl,
      icon: (props: React.ComponentPropsWithoutRef<'svg'>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
  ],
}

export default function Footer() {
  return (
    <footer
      aria-labelledby="footer-heading"
      className="border-t border-gray-200"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <Container>
        <div className="mx-auto px-6 pt-16 pb-8 sm:pt-24 lg:px-8 lg:pt-24">
          <div className="xl:grid xl:grid-cols-3 xl:gap-8">
            <div className="flex flex-wrap items-center gap-6 text-gray-900">
              <div className="flex items-center">
                <Image src={logo} alt="" className="h-10 w-auto" />

                <div className="ml-4">
                  <p className="text-base font-semibold">EPI Tranquille</p>
                  <p className="mt-0.5 text-sm">Gérez vos EPI simplement.</p>
                  <a
                    href="mailto:contact@epitranquille.com"
                    className="text-sm text-blue-500 underline"
                  >
                    contact@epitranquille.com
                  </a>
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-xs text-gray-600 hover:text-gray-900"
              >
                <Image
                  src={whatsappQr}
                  alt="QR code pour nous écrire sur WhatsApp"
                  className="h-20 w-20 rounded-md border border-gray-200"
                />
                <span>
                  Scannez pour
                  <br />
                  nous écrire
                  <br />
                  sur WhatsApp
                </span>
              </a>
            </div>
            <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
              <div className="md:grid md:grid-cols-2 md:gap-8">
                <div>
                  <h3 className="text-sm leading-6 font-semibold">
                    Notre solution
                  </h3>
                  <ul role="list" className="mt-6 space-y-4">
                    {navigation.solutions.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className="text-sm leading-6 text-gray-600 hover:text-gray-900"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-10 md:mt-0">
                  <h3 className="text-sm leading-6 font-semibold">
                    Des questions ?
                  </h3>
                  <ul role="list" className="mt-6 space-y-4">
                    {navigation.support.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className="text-sm leading-6 text-gray-600 hover:text-gray-900"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="md:grid md:grid-cols-2 md:gap-8">
                <div>
                  <h3 className="text-sm leading-6 font-semibold">
                    À propos d'EPI Tranquille
                  </h3>
                  <ul role="list" className="mt-6 space-y-4">
                    {navigation.company.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className="text-sm leading-6 text-gray-600 hover:text-gray-900"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-10 md:mt-0">
                  <h3 className="text-sm leading-6 font-semibold">
                    Informations légales
                  </h3>
                  <ul role="list" className="mt-6 space-y-4">
                    {navigation.legal.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className="text-sm leading-6 text-gray-600 hover:text-gray-900"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-16 border-t border-gray-200 pt-8 sm:mt-20 lg:mt-24 lg:flex lg:items-center lg:justify-between">
            <div>
              <h3 className="text-sm leading-6 font-semibold">
                Emportez votre registre EPI partout
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                L'application mobile EPI Tranquille est maintenant disponible
                gratuitement sur iOS et Android.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 lg:mt-0">
              <AppStoreLink />
              <GooglePlayLink />
            </div>
          </div>
          <div className="mt-10 border-t border-gray-200 pt-8">
            <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
              En partenariat avec
            </p>
            <ul
              role="list"
              className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              {partners.map((partner) => (
                <li key={partner.name}>
                  <Link
                    href={partner.href}
                    {...(partner.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="flex items-center gap-2 opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
                  >
                    <Image
                      src={partner.logo}
                      alt=""
                      className="h-7 w-auto rounded"
                    />
                    <span className="text-sm text-gray-500">
                      {partner.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 border-t border-gray-200 pt-8">
            <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
              Outil complémentaire
            </p>
            <p className="mt-3 text-sm text-gray-600">
              Pour gérer vos clients et vos journées guidées, découvrez{' '}
              <a
                href={guidemate.url}
                target="_blank"
                rel="noopener"
                className="font-semibold text-gray-900 underline hover:text-gray-700"
              >
                {guidemate.name}
              </a>
              , l'application des guides, accompagnateurs et moniteurs.{' '}
              <Link href="/guidemate" className="underline hover:text-gray-900">
                En savoir plus
              </Link>
            </p>
          </div>
          <div className="mt-8 border-t border-white/10 pt-8 md:flex md:items-center md:justify-between">
            <div className="flex space-x-6 md:order-2">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-gray-400"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon aria-hidden="true" className="h-6 w-6" />
                </a>
              ))}
            </div>
            <p className="mt-8 text-xs leading-5 text-gray-400 md:order-1 md:mt-0">
              &copy; {new Date().getFullYear()} EPI Tranquille. Tous droits
              réservés.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
