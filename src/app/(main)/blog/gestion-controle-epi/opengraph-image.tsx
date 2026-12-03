import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt =
  'Gestion des EPI : contrôles, fiche de vie et registre — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Blog · Guide pratique',
    title: 'Gestion des EPI : contrôles, fiche de vie et registre',
    subtitle: 'Le guide des moniteur·rices, clubs et structures',
    mobile: 'controles',
    web: 'web-controle',
  })
}
