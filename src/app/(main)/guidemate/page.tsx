import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { GuidemateLogo } from '@/components/GuidemateLogo'
import { JsonLd } from '@/components/JsonLd'
import { Logo } from '@/components/Logo'
import { guidemate } from '@/lib/guidemate'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'
import { type Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = pageMetadata({
  title: 'GuideMate et EPI Tranquille : gestion des clients et registre EPI',
  description:
    "EPI Tranquille collabore avec GuideMate, l'application de gestion des clients et des journées guidées pour guides, accompagnateurs et moniteurs. Vos clients avec GuideMate, votre registre EPI avec EPI Tranquille.",
  path: '/guidemate',
  ownCover: true,
})

const SIGNUP_URL =
  'https://app.epitranquille.com/signup/?utm_source=guidemate&utm_medium=partner&utm_campaign=guidemate'

function CheckIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="m5 12.5 4.5 4.5L19 7.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ToolCard({
  logo,
  title,
  description,
  items,
  cta,
}: {
  logo: React.ReactNode
  title: string
  description: string
  items: string[]
  cta: { label: string; href: string; external?: boolean }
}) {
  return (
    <div className="relative flex flex-col overflow-hidden rounded-3xl bg-white p-8 shadow-xl ring-1 shadow-gray-900/5 ring-gray-900/5">
      <div className="from-primary absolute inset-x-0 top-0 h-1.5 bg-linear-to-r to-green-400" />
      <div className="flex h-10 items-center text-2xl">{logo}</div>
      <h3 className="mt-6 text-xl font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
      <ul role="list" className="mt-6 flex-auto space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm text-gray-700">
            <CheckIcon className="text-primary h-5 w-5 flex-none" />
            {item}
          </li>
        ))}
      </ul>
      <Button
        href={cta.href}
        color="primary"
        className="mt-8 justify-center"
        {...(cta.external ? { target: '_blank', rel: 'noopener' } : {})}
      >
        {cta.label}
      </Button>
    </div>
  )
}

export default function GuidematePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Partenaires', path: '/partenaires' },
          { name: guidemate.name, path: '/guidemate' },
        ])}
      />
      <section className="pt-12 pb-20 sm:pt-16 sm:pb-32">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="from-primary/20 shadow-primary/10 ring-primary/15 relative overflow-hidden rounded-3xl bg-linear-to-br via-green-50 to-white p-8 shadow-xl ring-1 sm:p-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <a
                  href={guidemate.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Voir le site de ${guidemate.name}`}
                  className="flex-none self-start rounded-2xl bg-white px-4 py-3 text-2xl shadow-md ring-1 ring-gray-900/5 transition-transform hover:scale-105"
                >
                  <GuidemateLogo className="h-10" />
                </a>
                <div className="text-left">
                  <p className="text-primary text-sm font-semibold">
                    Collaboration
                  </p>
                  <h1 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                    Vos clients avec {guidemate.name}, vos EPI avec EPI
                    Tranquille.
                  </h1>
                  <p className="mt-3 text-base text-gray-600">
                    {guidemate.name} et EPI Tranquille sont deux outils de
                    gestion pensés pour les guides, accompagnateurs et
                    moniteurs, utilisables sur le terrain même sans réseau. Ils
                    ne font pas la même chose : ils se complètent. C'est pour ça
                    que nous avons choisi de nous faire connaître mutuellement.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-20 max-w-2xl text-center">
            <h2 className="section-title">Deux outils complémentaires</h2>
            <p className="section-subtitle">
              Chacun son métier, pour que vous passiez plus de temps dehors et
              moins devant l'administratif.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-4xl lg:grid-cols-2">
            <ToolCard
              logo={<GuidemateLogo className="h-9" />}
              title="Vos clients et vos journées guidées"
              description={`${guidemate.tagline}.`}
              items={[
                'Fiches clients : contacts, niveaux, historique des sorties',
                'Suivi des journées guidées et tableau de bord de saison',
                'Fonctionne hors ligne, synchronisé au retour du réseau',
                'Exports pour vos bilans et votre comptable',
              ]}
              cta={{
                label: `Découvrir ${guidemate.name}`,
                href: guidemate.url,
                external: true,
              }}
            />
            <ToolCard
              logo={<Logo />}
              title="Votre registre EPI, sur le web et le mobile"
              description="Le registre EPI des pros de la montagne, conçu selon la norme NF S72-701."
              items={[
                'Ajout des EPI depuis une base de données de produits',
                'Durée de vie et date de mise au rebut calculées',
                'Contrôles périodiques unitaires ou par lot, alertes',
                'Prêts et sorties, export PDF du registre',
              ]}
              cta={{ label: 'Créer mon compte gratuitement', href: SIGNUP_URL }}
            />
          </div>

          <div className="mx-auto mt-24 max-w-2xl">
            <div className="custom-typography">
              <h2>Pourquoi cette collaboration ?</h2>
              <p>
                Guides, accompagnateur·rices, moniteur·rices : votre métier,
                c'est d'emmener des gens dehors en sécurité. Autour, il y a le
                suivi des clients et des journées guidées d'un côté, et le suivi
                du matériel de l'autre, avec la tenue du registre de vos
                équipements de protection individuelle (EPI) et la traçabilité
                des contrôles.
              </p>
              <p>
                {guidemate.name} s'occupe de vos clients et de votre saison, EPI
                Tranquille de la gestion de vos EPI. Plutôt qu'un outil qui fait
                tout à moitié, deux outils spécialisés, pensés pour le terrain
                et utilisables hors ligne, qui se recommandent l'un l'autre.
              </p>
              <p>
                Pour en savoir plus sur vos obligations, lisez notre{' '}
                <Link href="/blog/pourquoi-registre-epi-obligatoire">
                  guide du registre EPI
                </Link>{' '}
                et notre guide sur la{' '}
                <Link href="/blog/gestion-controle-epi">
                  gestion et le contrôle des EPI
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
