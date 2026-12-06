'use client'

import { Button } from '@/components/Button'
import { reopenCookieConsent } from '@/components/CookieConsent'

/** Rouvre la bannière de consentement pour changer son choix (site et appli web). */
export function CookiePreferencesButton() {
  return (
    <Button variant="outline" color="gray" onClick={reopenCookieConsent}>
      Modifier mon choix sur les cookies
    </Button>
  )
}
