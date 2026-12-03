import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'Modèle de registre EPI Excel gratuit — EPI Tranquille'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    eyebrow: 'Modèle gratuit',
    title: 'Modèle de registre EPI Excel gratuit',
    subtitle: 'Remplissez-le, puis importez-le tel quel dans l’app',
    mobile: 'registre',
    web: 'web-ajouter',
  })
}
