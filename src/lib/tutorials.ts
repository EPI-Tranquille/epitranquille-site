/**
 * Vidéos de la page /tutoriels.
 *
 * La liste vient de l'app EPI Tranquille : le manifeste capsules/videos.json
 * du bucket public, écrit par son outil `just capsule-publier` (dépôt de
 * l'app, tools/capsules/README.md) et lu aussi par l'app web et l'app mobile.
 * Rien à modifier ici pour ajouter une vidéo, ni à redéployer.
 *
 * src/data/tutorials.json en est une copie de secours, utilisée si le
 * manifeste est injoignable ; la recopier de temps en temps suffit (les deux
 * formats, manifeste et ancien catalogue, sont acceptés).
 *
 * Chaque vidéo a sa propre page /tutoriels/<slug> : c'est elle que Google
 * indexe dans ses résultats vidéo, car la vidéo y est le contenu principal.
 */

import { type VideoObject, type WithContext } from 'schema-dts'

import fallbackCatalog from '@/data/tutorials.json'

export type Platform = 'web' | 'mobile'
export type Level = 'prise-en-main' | 'avance'

export interface Tutorial {
  /**
   * Fin de l'adresse de la page de la vidéo (/tutoriels/<slug>), en
   * minuscules et sans accents. Ne plus la modifier une fois la vidéo en
   * ligne : l'adresse est indexée par Google.
   */
  slug: string
  title: string
  description: string
  platform: Platform
  level: Level
  youtubeId: string
  /** Date de publication sur YouTube, au format AAAA-MM-JJ. */
  publishedAt: string
  /** Durée affichée sur la vignette, par exemple '4:32'. */
  duration?: string
  /**
   * Transcription ou texte de la vidéo, affiché sous le lecteur. Optionnel
   * mais recommandé : Google et les moteurs IA lisent ce texte, pas la vidéo.
   * L'outil de publication la tire de la voix off du script.
   */
  transcript?: string
  /** Fichier MP4 sur le bucket public (contentUrl pour Google). */
  videoUrl?: string
  /** Vignette sur le bucket public, sinon celle de YouTube. */
  poster?: string
}

/** Entrée du manifeste capsules/videos.json (server/config/videos.py de l'app). */
interface ManifestVideo {
  slug: string
  title: string
  description: string | null
  platform: Platform
  level?: Level
  url: string
  poster: string | null
  duration: number | null
  date: string | null
  youtube_id: string | null
  transcript: string | null
}

export interface TutorialCatalog {
  playlists: Record<Platform, { id: string; title: string }>
  tutorials: Tutorial[]
}

const CATALOG_URL =
  process.env.TUTORIALS_JSON_URL ??
  'https://epitranquille-public.s3.eu-west-3.amazonaws.com/capsules/videos.json'

export const youtubeChannelUrl =
  'https://www.youtube.com/channel/UCVw1rgsmCZj2N8g6iJWCyUQ'

export const platforms: Record<
  Platform,
  { label: string; description: string }
> = {
  web: {
    label: 'Application web',
    description:
      'Gérez votre registre au bureau ou au local du club : import Excel, contrôles détaillés, utilisateurs, prêts et sorties.',
  },
  mobile: {
    label: 'Application mobile',
    description:
      "Sur le terrain : ajout d'EPI par scan, contrôles rapides et consultation du registre, même hors connexion.",
  },
}

export const levels: Record<Level, { title: string; description: string }> = {
  'prise-en-main': {
    title: 'Prise en main',
    description:
      'Les bases pour démarrer : créer votre parc, ajouter vos premiers EPI et réaliser un premier contrôle.',
  },
  avance: {
    title: 'Usages avancés',
    description:
      'Pour aller plus loin : contrôles par lot, prêts et sorties, gestion à plusieurs, alertes et exports.',
  },
}

function isCatalog(data: unknown): data is TutorialCatalog {
  let catalog = data as TutorialCatalog
  return (
    Array.isArray(catalog?.tutorials) &&
    catalog.tutorials.every(
      (tutorial) =>
        typeof tutorial.slug === 'string' &&
        typeof tutorial.youtubeId === 'string' &&
        tutorial.platform in platforms &&
        tutorial.level in levels,
    ) &&
    typeof catalog.playlists?.web?.id === 'string' &&
    typeof catalog.playlists?.mobile?.id === 'string'
  )
}

function formatDuration(seconds: number): string {
  let total = Math.round(seconds)
  let hours = Math.floor(total / 3600)
  let minutes = Math.floor((total % 3600) / 60)
  let rest = String(total % 60).padStart(2, '0')
  return hours
    ? `${hours}:${String(minutes).padStart(2, '0')}:${rest}`
    : `${minutes}:${rest}`
}

/**
 * Manifeste de l'app -> catalogue du site. Seules les vidéos publiées sur
 * YouTube (lecteur et player_loc) et datées (Google ignore une vidéo sans
 * date) ont une page.
 */
export function catalogFromManifest(data: unknown): TutorialCatalog | null {
  let manifest = data as {
    playlists?: TutorialCatalog['playlists']
    videos?: ManifestVideo[]
  }
  if (!Array.isArray(manifest?.videos)) {
    return null
  }
  let tutorials = manifest.videos
    .filter(
      (video) =>
        typeof video?.slug === 'string' &&
        typeof video.youtube_id === 'string' &&
        typeof video.date === 'string' &&
        video.platform in platforms,
    )
    .map((video): Tutorial => ({
      slug: video.slug,
      title: video.title,
      description: video.description ?? '',
      platform: video.platform,
      level:
        video.level && video.level in levels ? video.level : 'prise-en-main',
      youtubeId: video.youtube_id as string,
      publishedAt: video.date as string,
      ...(video.duration && { duration: formatDuration(video.duration) }),
      ...(video.transcript && { transcript: video.transcript }),
      ...(video.url && { videoUrl: video.url }),
      ...(video.poster && { poster: video.poster }),
    }))
  let catalog = { playlists: manifest.playlists, tutorials } as TutorialCatalog
  return isCatalog(catalog) ? catalog : null
}

function parseCatalog(data: unknown): TutorialCatalog | null {
  return catalogFromManifest(data) ?? (isCatalog(data) ? data : null)
}

/** Lu côté serveur et mis en cache une heure : aucune requête par visiteur. */
export async function getTutorialCatalog(): Promise<TutorialCatalog> {
  try {
    let response = await fetch(CATALOG_URL, { next: { revalidate: 3600 } })
    if (response.ok) {
      let catalog = parseCatalog(await response.json())
      if (catalog) {
        return catalog
      }
    }
    console.warn(
      `Tutoriels : réponse inattendue de ${CATALOG_URL}, copie de secours utilisée.`,
    )
  } catch (error) {
    console.warn(
      `Tutoriels : ${CATALOG_URL} injoignable (${error instanceof Error ? error.message : error}), copie de secours utilisée.`,
    )
  }
  return parseCatalog(fallbackCatalog) as TutorialCatalog
}

/**
 * Slugs déjà publiés sur le site (pages indexées) qui ne sont plus dans le
 * manifeste, avec le slug de la vidéo qui les remplace. Leur page redirige :
 * vers la remplaçante (308) dès qu'elle est publiée, sinon vers /tutoriels
 * (307, temporaire : la page revient si le slug est republié). Ne pas retirer
 * une entrée tant que l'ancienne page peut être indexée.
 */
export const retiredTutorials: Record<string, string | null> = {
  'creer-son-compte': null, // à republier avec la nouvelle interface, même slug
  'modifier-supprimer-parc': 'gerer-ses-parcs-mobile',
}

export async function getTutorials(): Promise<Tutorial[]> {
  return (await getTutorialCatalog()).tutorials
}

export function watchUrl(tutorial: Tutorial): string {
  return `https://www.youtube.com/watch?v=${tutorial.youtubeId}`
}

export function thumbnailUrl(tutorial: Tutorial): string {
  return (
    tutorial.poster ??
    `https://i.ytimg.com/vi/${tutorial.youtubeId}/hqdefault.jpg`
  )
}

export function embedUrl(tutorial: Tutorial): string {
  return `https://www.youtube-nocookie.com/embed/${tutorial.youtubeId}`
}

export function playlistUrl(playlistId: string): string {
  return `https://www.youtube.com/playlist?list=${playlistId}`
}

export function tutorialPath(tutorial: Tutorial): string {
  return `/tutoriels/${tutorial.slug}`
}

/** Convertit une durée '4:32' ou '1:02:05' au format ISO 8601 (PT4M32S). */
export function isoDuration(duration: string): string {
  let [seconds = 0, minutes = 0, hours = 0] = duration
    .split(':')
    .map(Number)
    .reverse()
  return `PT${hours ? `${hours}H` : ''}${minutes ? `${minutes}M` : ''}${seconds}S`
}

/** Durée en secondes, pour le sitemap vidéo. */
export function durationInSeconds(duration: string): number {
  return duration
    .split(':')
    .map(Number)
    .reduce((total, part) => total * 60 + part, 0)
}

export function videoObjectSchema(
  tutorial: Tutorial,
  siteUrl: string,
): WithContext<VideoObject> {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: `${tutorial.title} — Tutoriel EPI Tranquille (${platforms[tutorial.platform].label.toLowerCase()})`,
    description: tutorial.description,
    thumbnailUrl: thumbnailUrl(tutorial),
    // Google ignore une vidéo sans date de publication.
    uploadDate: tutorial.publishedAt,
    ...(tutorial.duration && { duration: isoDuration(tutorial.duration) }),
    ...(tutorial.transcript && { transcript: tutorial.transcript }),
    // Le fichier vidéo lui-même quand il est hébergé chez nous : Google
    // l'indexe mieux qu'une page YouTube.
    contentUrl: tutorial.videoUrl ?? watchUrl(tutorial),
    embedUrl: embedUrl(tutorial),
    url: `${siteUrl}${tutorialPath(tutorial)}`,
    inLanguage: 'fr',
    isFamilyFriendly: true,
    publisher: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'EPI Tranquille',
    },
  }
}
