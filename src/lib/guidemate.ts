/**
 * Collaboration avec GuideMate (www.guidemate.app), application de gestion
 * des clients et des journées guidées pour guides, accompagnateurs et
 * moniteurs. GuideMate met un bandeau
 * EPI Tranquille sur son site, nous en mettons un sur le nôtre :
 * - bandeau en milieu de page d'accueil (components/GuidemateBanner.tsx) ;
 * - logo dans « En partenariat avec » du pied de page (images/logos/logo_guidemate.svg,
 *   l'icône de leur site) ;
 * - page dédiée /guidemate, et une section sur /partenaires.
 *
 * Le logo reprend celui de l'en-tête de leur site (icône montagne sarcelle et
 * nom), dessiné dans components/GuidemateLogo.tsx. Pour un fichier fourni
 * par GuideMate : le déposer dans src/images/logos/ et le renseigner dans `logo`.
 */
import { type StaticImageData } from 'next/image'

export const guidemate: {
  name: string
  tagline: string
  /** Site de GuideMate, avec les paramètres de suivi des clics. */
  url: string
  logo: StaticImageData | null
} = {
  name: 'GuideMate',
  tagline:
    "L'application de gestion des clients et des journées guidées pour guides, accompagnateurs et moniteurs",
  url: 'https://www.guidemate.app/?utm_source=epitranquille&utm_medium=partner&utm_campaign=guidemate',
  logo: null,
}
