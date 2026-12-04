/**
 * Central place for the mobile app store links.
 *
 * Both apps are live as of 2026-08-21. As long as the corresponding
 * `*Ready` flag is `false`, download buttons render in a disabled
 * "Bientôt disponible" state instead of linking out — flip a flag back
 * to `false` (e.g. during a takedown) and every button using
 * `AppStoreLink`/`GooglePlayLink` picks it up automatically, no other
 * file needs to change.
 */
export const appStoreReady = true
export const appStoreId = '6478505798'
export const appStoreUrl = `https://apps.apple.com/fr/app/epi-tranquille/id${appStoreId}`

export const playStoreReady = true
export const playStoreUrl =
  'https://play.google.com/store/apps/details?id=com.epitranquille.app'

/** Fiche officielle (AFNOR Norm'Info) de la norme NF S72-701 de 2008. */
export const normeNfS72701Url =
  'https://norminfo.afnor.org/norme/nf-s72-701/mise-a-disposition-dequipements-de-protection-individuelle-pour-activites-physiques-sportives-educatives-et-de-loisirs/81180'

/**
 * Compte WhatsApp Business d'EPI Tranquille (ligne dédiée, réponses du lundi
 * au jeudi matin). `whatsappUrl` ouvre une discussion avec un message
 * pré-rempli ; le profil, le message d'accueil et le catalogue sont décrits
 * dans le dépôt de communication (`whatsapp/README.md`). Le numéro n'est pas
 * affiché sur le site : on passe par ce lien ou par le QR code du pied de page
 * (`src/images/whatsapp-qr.svg`, qui encode https://wa.me/33687591214).
 */
export const whatsappUrl = `https://wa.me/33687591214?text=${encodeURIComponent(
  "Bonjour, j'ai une question sur EPI Tranquille",
)}`
