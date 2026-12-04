import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt =
  'GuideMate et EPI Tranquille : vos clients et votre registre EPI'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Collaboration GuideMate',
    title: 'Vos clients avec GuideMate, vos EPI avec EPI Tranquille',
    subtitle:
      'Deux outils complémentaires pour guides, accompagnateurs et moniteurs',
    mobile: 'controles',
    web: 'web-dashboard',
  })
}
