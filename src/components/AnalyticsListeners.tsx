'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

import { APP_HOST, pageName, track, withSiteCampaign } from '@/lib/analytics'

// Événements du site (plan de suivi : analytics/README.md du dépôt de communication), relevés à un
// seul endroit plutôt que dans chaque bouton :
// - clics sur les liens vers l'inscription, les stores, WhatsApp et le modèle Excel ;
// - paramètres de campagne ajoutés aux liens vers l'appli (withSiteCampaign), avec ou sans accord ;
// - lecture d'une vidéo intégrée (clic dans le cadre YouTube : la fenêtre perd le focus) ;
// - lecture d'un article du guide jusqu'aux trois quarts.
// L'emplacement d'un lien est l'attribut data-placement le plus proche, sinon l'en-tête, le pied
// de page ou l'id de la section qui le contient.

function placementOf(element: Element): string {
  let explicit =
    element.closest<HTMLElement>('[data-placement]')?.dataset.placement
  if (explicit) return explicit
  if (element.closest('header')) return 'header'
  if (element.closest('footer')) return 'footer'
  return element.closest('section[id]')?.id || 'page'
}

function linkEvent(url: URL): [string, Record<string, unknown>] | null {
  if (url.host === APP_HOST) {
    return url.pathname.startsWith('/signup')
      ? ['cta_signup_clicked', {}]
      : ['app_link_clicked', {}]
  }
  if (url.host === 'apps.apple.com')
    return ['store_link_clicked', { store: 'ios' }]
  if (url.host === 'play.google.com')
    return ['store_link_clicked', { store: 'android' }]
  if (url.host === 'wa.me') return ['whatsapp_clicked', {}]
  if (url.pathname.endsWith('.xlsx'))
    return ['template_downloaded', { file: url.pathname.split('/').pop() }]
  return null
}

export function AnalyticsListeners() {
  let pathname = usePathname()

  // Liens : la campagne est ajoutée dès l'appui (avant l'ouverture, y compris dans un nouvel
  // onglet), l'événement au clic.
  useEffect(() => {
    function tagLink(event: Event) {
      let link = (event.target as Element | null)?.closest?.(
        'a[href]',
      ) as HTMLAnchorElement | null
      if (!link) return
      let tagged = withSiteCampaign(
        link.href,
        pageName(window.location.pathname),
        placementOf(link),
      )
      if (tagged !== link.href) link.href = tagged
      return link
    }
    function onClick(event: MouseEvent) {
      let link = tagLink(event)
      if (!link) return
      let match = linkEvent(new URL(link.href))
      if (match) {
        let [name, properties] = match
        track(name, {
          ...properties,
          placement: placementOf(link),
          page: window.location.pathname,
        })
      }
    }
    document.addEventListener('pointerdown', tagLink, true)
    document.addEventListener('contextmenu', tagLink, true)
    document.addEventListener('click', onClick, true)
    document.addEventListener('auxclick', onClick, true)
    return () => {
      document.removeEventListener('pointerdown', tagLink, true)
      document.removeEventListener('contextmenu', tagLink, true)
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('auxclick', onClick, true)
    }
  }, [])

  // Vidéo intégrée : un clic dans le cadre YouTube retire le focus de la page.
  useEffect(() => {
    let played = new Set<string>()
    function onBlur() {
      let frame = document.activeElement
      if (
        !(frame instanceof HTMLIFrameElement) ||
        !frame.src.includes('youtube')
      )
        return
      let slug = frame.dataset.videoSlug ?? frame.title
      if (played.has(slug)) return
      played.add(slug)
      track('video_played', { slug, page: window.location.pathname })
    }
    window.addEventListener('blur', onBlur)
    return () => window.removeEventListener('blur', onBlur)
  }, [pathname])

  // Article du guide lu aux trois quarts, une fois par page.
  useEffect(() => {
    if (!/^\/guide\/[^/]+/.test(pathname)) return
    let sent = false
    function onScroll() {
      let scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      if (sent || scrollable <= 0) return
      if (window.scrollY / scrollable >= 0.75) {
        sent = true
        track('article_read', {
          slug: pathname.replace(/^\/guide\//, '').replace(/\/$/, ''),
          depth: 75,
        })
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return null
}
