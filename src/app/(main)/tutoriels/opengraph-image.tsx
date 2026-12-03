import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'Prenez en main EPI Tranquille en vidéo — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Tutoriels vidéo',
    title: 'Prenez en main EPI Tranquille en vidéo',
    subtitle: 'Sur le web et l’application mobile, pas à pas',
    mobile: 'ajouter',
    web: 'web-ajouter',
  })
}
