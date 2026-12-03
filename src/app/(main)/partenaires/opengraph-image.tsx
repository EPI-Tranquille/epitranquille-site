import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'Un accès privilégié pour vos adhérent·es — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Partenaires',
    title: 'Un accès privilégié pour vos adhérent·es',
    subtitle: 'SNAPEC, SNPSC et les organisations partenaires',
    mobile: 'registre',
    web: 'web-ajouter',
  })
}
