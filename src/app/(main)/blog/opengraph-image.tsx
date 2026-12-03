import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'Conseils et bonnes pratiques pour vos EPI — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Blog',
    title: 'Conseils et bonnes pratiques pour vos EPI',
    subtitle: 'Obligations, contrôles, durée de vie et registre',
    mobile: 'export-pdf',
    web: 'web-ajouter',
  })
}
