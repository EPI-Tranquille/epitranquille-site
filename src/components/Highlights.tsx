import { Container } from '@/components/Container'
import { normeNfS72701Url } from '@/config/links'

const highlights = [
  {
    title: 'NF S72-701',
    description: 'Fiche de vie, contrôles et prêts comme le décrit la norme',
    href: normeNfS72701Url,
  },
  {
    title: 'Web + mobile',
    description: 'Navigateur, iOS et Android, synchronisés',
  },
  {
    title: 'Hors connexion',
    description: 'Registre consultable au pied de la falaise',
  },
  {
    title: 'Gratuit',
    description: 'Pour démarrer, sans limite de durée',
  },
]

/** Key arguments strip, right under the hero. */
export function Highlights() {
  return (
    <section aria-label="Points forts d'EPI Tranquille">
      <Container>
        <ul className="grid grid-cols-2 gap-3 py-10 sm:gap-6 sm:py-16 lg:grid-cols-4">
          {highlights.map((highlight) => (
            <li
              key={highlight.title}
              className="rounded-2xl bg-gray-100 p-4 sm:bg-transparent sm:p-0"
            >
              <p className="text-[1.0625rem] font-bold tracking-tight text-gray-950 sm:text-[1.75rem]">
                {highlight.href ? (
                  <a
                    href={highlight.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-gray-300 underline-offset-4 hover:decoration-gray-500"
                  >
                    {highlight.title}
                  </a>
                ) : (
                  highlight.title
                )}
              </p>
              <p className="mt-1 text-[0.8125rem] leading-snug text-gray-600 sm:mt-1.5 sm:text-[0.9375rem]">
                {highlight.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
