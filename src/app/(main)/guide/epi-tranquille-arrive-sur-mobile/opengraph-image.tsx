import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'EPI Tranquille arrive sur mobile — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Actualités',
    title: 'EPI Tranquille arrive sur mobile',
    subtitle: 'iPhone et Android, même hors connexion',
    mobile: 'hors-connexion',
    web: 'web-dashboard',
  })
}
