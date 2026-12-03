import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'Offrez EPI Tranquille à vos adhérent·es — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Devenir partenaire',
    title: 'Offrez EPI Tranquille à vos adhérent·es',
    subtitle:
      'Syndicats, clubs, centres de formation, universités et collectivités',
    mobile: 'accueil',
    web: 'web-controle',
  })
}
