import posthog from 'posthog-js'

// Runs on the client before the app hydrates (Next.js "instrumentation-client"
// convention). This replaces the old pattern of calling posthog.init() inside
// providers.tsx behind a `typeof window !== 'undefined'` check.
const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY

if (posthogKey) {
  posthog.init(posthogKey, {
    // Projet européen (Francfort). Même projet et même clé que l'appli web.
    api_host:
      process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://eu.i.posthog.com',
    // Pas de fiche personne pour un visiteur anonyme : elle n'est créée qu'à
    // la connexion dans l'appli (identify), qui reprend sa source d'arrivée.
    person_profiles: 'identified_only',
    // We track pageviews manually (see PostHogPageView.tsx) because
    // Next.js App Router client-side navigations don't fire the events
    // PostHog's automatic pageview capture relies on.
    capture_pageview: false,
    // Seuls les événements du plan de suivi (AnalyticsListeners.tsx) : pas de
    // capture automatique des clics, pas d'enregistrement de session.
    autocapture: false,
    disable_session_recording: true,
    // Web Vitals (LCP, CLS, INP) par page, pour le SEO.
    capture_performance: { web_vitals: true, network_timing: false },
    // No cookie is written and no event leaves the browser until the visitor
    // accepts the cookie banner (see CookieConsent.tsx), which calls
    // posthog.opt_in_capturing(). This is PostHog's documented pattern for
    // consent-gated tracking — required here since our politique-cookies
    // page promises a consent banner before any audience-measurement cookie.
    opt_out_capturing_by_default: true,
    // Ni cookie ni stockage PostHog avant l'accord (sans cette option,
    // l'identifiant de navigateur était écrit dès le premier chargement).
    opt_out_persistence_by_default: true,
    // Pas de feature flags : aucune requête portant un identifiant avant
    // l'accord (seuls la configuration et le script des Web Vitals, sans
    // identifiant, sont chargés).
    advanced_disable_flags: true,
    // Choix gardé dans un cookie sur .epitranquille.com, commun avec l'appli
    // web (app.epitranquille.com) : un choix fait sur l'un vaut pour l'autre.
    opt_out_capturing_persistence_type: 'cookie',
    cross_subdomain_cookie: true,
    persistence: 'localStorage+cookie',
    // Source de la première visite (UTM, référent, page d'arrivée) dans le
    // cookie commun : l'appli la rattache au compte créé ensuite.
    cookie_persisted_properties: ['$initial_person_info'],
  })
} else if (process.env.NODE_ENV === 'development') {
  console.info(
    '[PostHog] NEXT_PUBLIC_POSTHOG_KEY is not set — analytics disabled. See .env.example.',
  )
}
