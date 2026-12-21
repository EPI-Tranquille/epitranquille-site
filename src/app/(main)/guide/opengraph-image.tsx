import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'Le guide pour gérer vos EPI — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Guide',
    title: 'Tout savoir pour gérer vos EPI',
    subtitle: 'Obligations, contrôles, durée de vie et registre',
    mobile: 'export-pdf',
    web: 'web-ajouter',
  })
}
