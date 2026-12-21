import posthog from 'posthog-js'

/**
 * Événements de mesure d'audience du site (PostHog, projet européen). Plan de suivi et noms des
 * événements : dépôt EPI-Tranquille/epitranquille-com, `analytics/README.md`.
 *
 * Sans clé (NEXT_PUBLIC_POSTHOG_KEY) ou sans l'accord du visiteur (CookieConsent.tsx), PostHog
 * ignore l'appel : rien n'est envoyé.
 */
export function track(event: string, properties: Record<string, unknown> = {}) {
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return
  posthog.capture(event, properties)
}

/** Adresse de l'appli web. */
export const APP_HOST = 'app.epitranquille.com'

/**
 * Paramètres de campagne ajoutés aux liens du site vers l'appli au moment du clic (voir
 * AnalyticsListeners.tsx) : l'inscription garde ainsi la page et l'emplacement qui l'ont amenée,
 * même sans l'accord du visiteur, puisque rien n'est stocké dans le navigateur. Un lien qui a déjà
 * sa propre source (partenaire SNAPEC…) est laissé tel quel.
 */
export function withSiteCampaign(
  href: string,
  page: string,
  placement: string,
): string {
  let url: URL
  try {
    url = new URL(href)
  } catch {
    return href
  }
  if (url.host !== APP_HOST) return href
  // Déjà marqué par le site (en-tête resté affiché d'une page à l'autre) : remis à jour. Marqué
  // autrement : laissé tel quel.
  let source = url.searchParams.get('utm_source')
  if (source && source !== 'site') return href
  url.searchParams.set('utm_source', 'site')
  url.searchParams.set('utm_medium', 'referral')
  url.searchParams.set('utm_campaign', page)
  url.searchParams.set('utm_content', placement)
  return url.toString()
}

/** Page courante sous une forme courte pour utm_campaign : « accueil », « guide/duree-de-vie-epi ». */
export function pageName(pathname: string): string {
  let trimmed = pathname.replace(/^\/+|\/+$/g, '')
  return trimmed || 'accueil'
}
