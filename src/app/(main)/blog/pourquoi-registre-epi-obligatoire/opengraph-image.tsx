import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'Pourquoi le registre EPI est obligatoire — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Blog',
    title: 'Pourquoi le registre EPI est obligatoire',
    subtitle: 'Obligations, contrôle annuel et traçabilité',
    mobile: 'export-pdf',
    web: 'web-dashboard',
  })
}
