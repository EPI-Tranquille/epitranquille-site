import { appStoreUrl, playStoreUrl } from '@/config/links'

/**
 * Address encoded in the "download the app" QR code (src/images/app-download-qr.svg):
 * never remove it. Sends each phone to its store; any other device lands on
 * the download section of the homepage.
 *
 * 307 (temporary) so that browsers never cache the destination.
 */
export function GET(request: Request) {
  const userAgent = request.headers.get('user-agent') ?? ''

  let destination = new URL('/#essai-gratuit', request.url).toString()
  if (/android/i.test(userAgent)) {
    destination = playStoreUrl
  } else if (/iphone|ipad|ipod/i.test(userAgent)) {
    destination = appStoreUrl
  }

  return Response.redirect(destination, 307)
}
