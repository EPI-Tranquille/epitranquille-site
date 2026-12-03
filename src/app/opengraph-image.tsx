import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '@/lib/og'

// Couverture par défaut (accueil, pages légales). Les autres pages ont la
// leur, dans leur dossier. X/Twitter reprend la même image.
export const alt =
  'EPI Tranquille, le registre EPI sur le web et mobile : tableau de bord web et application iPhone et Android'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return ogImage({
    title: 'Gérez vos EPI simplement',
    subtitle:
      'Le registre EPI des pros de l’escalade, du canyon, de la spéléo et de l’alpinisme',
  })
}
