import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { whatsappNumber, whatsappUrl } from '@/config/links'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'
import { type Metadata } from 'next'

export const metadata: Metadata = pageMetadata({
  title: 'Nous contacter',
  description:
    'Une question sur EPI Tranquille, votre compte ou un partenariat ? Contactez notre équipe par e-mail ou sur WhatsApp, nous vous répondons rapidement.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <section className="pt-12 pb-20 sm:pt-16 sm:pb-32">
      <Container>
        <JsonLd
          data={breadcrumbSchema([{ name: 'Contact', path: '/contact' }])}
        />
        <h1 className="section-title">Nous contacter</h1>
        <p className="section-subtitle">
          Vous pouvez nous contacter par email à l'adresse suivante{' '}
          <a
            href="mailto:contact@epitranquille.com"
            className="text-blue-500 underline hover:text-blue-600"
          >
            contact@epitranquille.com
          </a>
          , sur WhatsApp au{' '}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline hover:text-blue-600"
          >
            {whatsappNumber}
          </a>{' '}
          (du lundi au jeudi matin) ou bien via le chat en bas à droite, nous
          répondrons avec plaisir à vos questions !
        </p>
      </Container>
    </section>
  )
}
