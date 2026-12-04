import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt =
  'Guidemate et EPI Tranquille : vos activités outdoor et votre registre EPI'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Collaboration Guidemate',
    title: 'Vos activités avec Guidemate, vos EPI avec EPI Tranquille',
    subtitle:
      "Deux outils complémentaires pour les pros de l'escalade et de la montagne",
    mobile: 'controles',
    web: 'web-dashboard',
  })
}
