import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt =
  'Registre EPI gratuit pour les adhérent·es du SNAPEC — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Partenaire SNAPEC',
    title: 'Registre EPI gratuit pour les adhérent·es du SNAPEC',
    subtitle: 'Activation depuis l’extranet, contrôles et alertes inclus',
    mobile: 'alertes',
    web: 'web-dashboard',
  })
}
