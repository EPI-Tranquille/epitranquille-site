import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'Durée de vie des EPI : calcul et réforme — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Guide',
    title: 'Durée de vie des EPI : calcul et réforme',
    subtitle: 'Textile, plastique, métal : quand réformer un EPI',
    mobile: 'identifier-photo',
    web: 'web-ajouter',
  })
}
