import { Container } from '@/components/Container'
import { appRating } from '@/lib/seo'

// TODO: avis provisoires à remplacer par de vrais retours utilisateurs avant
// d'afficher la section (elle est masquée sur l'accueil en attendant).
interface Review {
  body: string
  name: string
  role: string
  /** Avatar background, one per card. */
  color: string
}

const reviews: Array<Review> = [
  {
    body: "Je gérais mon registre sur Excel depuis des années, c'était devenu ingérable. Avec EPI Tranquille j'ai retrouvé tous mes EPI en une soirée.",
    name: 'Julie',
    role: 'Monitrice d’escalade indépendante',
    color: 'bg-green-700',
  },
  {
    body: "Les alertes de contrôle me font gagner un temps précieux avant chaque saison. On sent que l'outil a été conçu avec des pros de la montagne.",
    name: 'Marc',
    role: 'Guide de haute montagne',
    color: 'bg-sky-700',
  },
  {
    body: 'Plusieurs bénévoles gèrent le matériel, et pouvoir tous accéder au même registre EPI a changé notre organisation.',
    name: 'Sophie',
    role: 'Salle d’escalade associative',
    color: 'bg-indigo-600',
  },
]

function StarIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" {...props}>
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

function Stars({ className }: { className: string }) {
  return (
    <div className="flex gap-1" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <StarIcon key={index} className={`fill-amber-500 ${className}`} />
      ))}
    </div>
  )
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function ReviewCard({ body, name, role, color }: Review) {
  return (
    <figure className="relative flex flex-col rounded-3xl border border-gray-200 bg-white p-7 sm:p-8">
      <span
        aria-hidden="true"
        className="absolute top-5 right-7 font-serif text-6xl leading-none text-green-100"
      >
        ”
      </span>
      <Stars className="h-5 w-5" />
      <blockquote className="mt-5 flex-auto text-[1.0625rem] leading-relaxed text-gray-600">
        <p>« {body} »</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4">
        <span
          aria-hidden="true"
          className={`flex h-12 w-12 flex-none items-center justify-center rounded-full text-base font-bold text-white ${color}`}
        >
          {initials(name)}
        </span>
        <span>
          <span className="block text-base font-semibold text-gray-950">
            {name}
          </span>
          <span className="block text-sm text-gray-500">{role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="py-16 sm:py-28"
    >
      <Container>
        <div className="text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-green-700 uppercase">
            Témoignages
          </p>
          <h2
            id="reviews-title"
            className="mt-4 text-[1.875rem] leading-tight font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl sm:leading-[1.1]"
          >
            Ils gèrent déjà leur parc EPI
            <br />
            <span className="text-gray-400">l'esprit tranquille.</span>
          </h2>
          {appRating && (
            <div className="mt-6 flex items-center justify-center gap-3">
              <Stars className="h-6 w-6" />
              <p className="text-base text-gray-500">
                {appRating.ratingValue.toLocaleString('fr-FR')}/5 ·{' '}
                {appRating.ratingCount} avis
              </p>
            </div>
          )}
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 md:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.name} {...review} />
          ))}
        </div>
      </Container>
    </section>
  )
}
