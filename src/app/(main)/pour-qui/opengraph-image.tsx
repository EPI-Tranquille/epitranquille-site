import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt =
  'Pour les pros, les clubs et les secours en montagne — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Pour qui ?',
    title: 'Pour les pros, les clubs et les secours en montagne',
    subtitle:
      'Encadrant·es, salles d’escalade, collectivités, SUAPS, PGHM et SDIS',
    mobile: 'controles',
    web: 'web-controle',
  })
}
