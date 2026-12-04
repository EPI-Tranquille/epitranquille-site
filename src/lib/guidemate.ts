/**
 * Collaboration avec Guidemate, outil de gestion des activités outdoor pour
 * les pros de l'escalade et de la montagne. Guidemate met un bandeau
 * EPI Tranquille sur son site, nous en mettons un sur le nôtre :
 * - bandeau en milieu de page d'accueil (components/GuidemateBanner.tsx) ;
 * - ligne « Outil complémentaire » dans le pied de page ;
 * - page dédiée /guidemate, et une section sur /partenaires.
 *
 * Pour le logo officiel : déposer le fichier dans src/images/logos/ et le
 * renseigner dans `logo`. Tant qu'il est absent, un logo texte s'affiche.
 */
import { type StaticImageData } from 'next/image'

export const guidemate: {
  name: string
  tagline: string
  /** Site de Guidemate, avec les paramètres de suivi des clics. */
  url: string
  logo: StaticImageData | null
} = {
  name: 'Guidemate',
  tagline:
    "L'outil de gestion des activités outdoor pour les pros de l'escalade et de la montagne",
  url: 'https://guidemate.fr/?utm_source=epitranquille&utm_medium=partner&utm_campaign=guidemate',
  logo: null,
}
