const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})
const withMDX = require('@next/mdx')()

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  redirects() {
    return [
      // Le blog est devenu le guide : les anciennes adresses (liens externes,
      // résultats Google) redirigent définitivement vers les nouvelles.
      {
        source: '/blog',
        destination: '/guide',
        permanent: true,
      },
      {
        source: '/blog/:path*',
        destination: '/guide/:path*',
        permanent: true,
      },
      // URL imprimée dans le QR code des stickers : ne jamais la supprimer.
      // Changer uniquement `destination` pour la faire pointer ailleurs.
      // `permanent: false` (307) évite que navigateurs et proxies mettent la
      // redirection en cache, pour qu'un changement soit pris en compte de suite.
      {
        source: '/onboarding',
        destination:
          '/?utm_source=sticker&utm_medium=qrcode&utm_campaign=onboarding',
        permanent: false,
      },
      // Une adresse par support imprimé, pour distinguer leurs visites dans
      // PostHog. Mêmes règles que ci-dessus une fois l'adresse imprimée.
      {
        source: '/onboarding-sticker',
        destination:
          '/?utm_source=sticker&utm_medium=qrcode&utm_campaign=onboarding',
        permanent: false,
      },
      {
        source: '/onboarding-flyer',
        destination:
          '/?utm_source=flyer&utm_medium=qrcode&utm_campaign=onboarding',
        permanent: false,
      },
    ]
  },
}

module.exports = withBundleAnalyzer(withMDX(nextConfig))
