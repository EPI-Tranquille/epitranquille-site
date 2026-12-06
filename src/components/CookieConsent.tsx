'use client'

import { useSyncExternalStore } from 'react'
import posthog from 'posthog-js'
import Link from 'next/link'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'

// PostHog est initialisé avec opt_out_capturing_by_default (instrumentation-client.ts) : aucun
// cookie de mesure et aucun événement avant le choix du visiteur ici. Ce choix est gardé par
// PostHog dans un cookie sur .epitranquille.com, commun avec l'appli web : un visiteur qui a déjà
// répondu dans l'appli ne revoit pas la bannière, et inversement.

const CHANGE_EVENT = 'epitranquille:consent-change'
// Ancienne clé (choix gardé dans le navigateur avant le cookie commun) : reprise une fois.
const LEGACY_STORAGE_KEY = 'epitranquille-cookie-consent'

function migrateLegacyChoice() {
  let legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY)
  if (legacy === null) return
  window.localStorage.removeItem(LEGACY_STORAGE_KEY)
  if (posthog.get_explicit_consent_status() !== 'pending') return
  if (legacy === 'accepted') posthog.opt_in_capturing()
  else posthog.opt_out_capturing()
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange)
  return () => window.removeEventListener(CHANGE_EVENT, onChange)
}

function isPending() {
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return false
  migrateLegacyChoice()
  return posthog.get_explicit_consent_status() === 'pending'
}

function getServerSnapshot() {
  // Le choix n'existe que dans le navigateur : bannière masquée côté serveur,
  // le client se resynchronise au montage.
  return false
}

function choose(granted: boolean) {
  if (granted) {
    posthog.opt_in_capturing()
    // La page vue de la page en cours a été ignorée tant que le visiteur
    // n'avait pas choisi : on l'envoie maintenant.
    posthog.capture('$pageview', { $current_url: window.location.href })
  } else {
    posthog.opt_out_capturing()
  }
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

/** Rouvre la bannière (page « Politique de cookies ») pour changer d'avis. */
export function reopenCookieConsent() {
  posthog.clear_opt_in_out_capturing()
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export function CookieConsent() {
  let pending = useSyncExternalStore(subscribe, isPending, getServerSnapshot)

  if (!pending) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white py-4 shadow-2xl shadow-gray-900/10">
      <Container>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-gray-700">
            Nous utilisons des cookies de mesure d&apos;audience, hébergés en
            Europe, pour comprendre comment vous utilisez le site et
            l&apos;application. Vous pouvez accepter ou refuser, et changer
            d&apos;avis à tout moment — en savoir plus dans notre{' '}
            <Link href="/politique-cookies" className="underline">
              politique de cookies
            </Link>
            .
          </p>
          <div className="flex flex-none gap-3">
            <Button
              variant="outline"
              color="gray"
              onClick={() => choose(false)}
            >
              Refuser
            </Button>
            <Button color="primary" onClick={() => choose(true)}>
              Accepter
            </Button>
          </div>
        </div>
      </Container>
    </div>
  )
}
