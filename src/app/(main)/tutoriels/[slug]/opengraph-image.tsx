import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'
import { getTutorials, platforms, thumbnailUrl } from '@/lib/tutorials'

export const alt = 'Tutoriel vidéo EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export async function generateStaticParams() {
  return (await getTutorials()).map((tutorial) => ({ slug: tutorial.slug }))
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  let slug = (await params).slug
  let tutorial = (await getTutorials()).find((t) => t.slug === slug)
  if (!tutorial) {
    return ogImage({
      eyebrow: 'Tutoriels vidéo',
      title: 'Prenez en main EPI Tranquille en vidéo',
      mobile: 'ajouter',
      web: 'web-ajouter',
    })
  }
  let platform = platforms[tutorial.platform].label.toLowerCase()
  return ogImage({
    eyebrow: `Tutoriel vidéo · ${platform}`,
    title: tutorial.title,
    subtitle: tutorial.duration
      ? `${tutorial.duration} pour tout comprendre, pas à pas`
      : 'Pas à pas, en quelques minutes',
    video: thumbnailUrl(tutorial),
  })
}
