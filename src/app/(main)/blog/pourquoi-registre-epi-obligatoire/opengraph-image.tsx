import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt =
  'Registre EPI : définition, obligations, contenu et modèle — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Guide',
    title: 'Registre EPI : le guide complet',
    subtitle: 'Obligations, contenu, contrôles et modèle gratuit',
    mobile: 'export-pdf',
    web: 'web-dashboard',
  })
}
