import { readFile } from 'node:fs/promises'
import path from 'node:path'

import { ImageResponse } from 'next/og'

/**
 * Images de couverture Open Graph (aperçus Facebook, LinkedIn, WhatsApp,
 * iMessage, X…), générées au build par les fichiers `opengraph-image.tsx`.
 *
 * Même charte que les visuels des stores et d'Instagram (dépôt de l'app,
 * docs/communication/) : fond ardoise et halo vert, Inter, accroche à gauche,
 * captures de l'app web et mobile à droite.
 *
 * Captures et polices : src/og/. Pour changer une capture, remplacer le JPG
 * (≈ 520 px de large pour le mobile, 1100 px pour le web, compte de
 * démonstration « Camille Martin » uniquement).
 */

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = 'image/png'

const G = '#08c770'
const DARK = '#111318'

const OG_DIR = path.join(process.cwd(), 'src/og')

export type MobileScreen =
  | 'accueil'
  | 'controles'
  | 'alertes'
  | 'identifier-photo'
  | 'ajouter'
  | 'hors-connexion'
  | 'registre'
  | 'export-pdf'

export type WebScreen = 'web-dashboard' | 'web-ajouter' | 'web-controle'

async function dataUrl(file: string) {
  let data = await readFile(path.join(OG_DIR, file))
  return `data:image/jpeg;base64,${data.toString('base64')}`
}

async function remoteDataUrl(url: string) {
  try {
    let response = await fetch(url)
    if (!response.ok) return null
    let type = response.headers.get('content-type') ?? 'image/jpeg'
    let data = Buffer.from(await response.arrayBuffer())
    return `data:${type};base64,${data.toString('base64')}`
  } catch {
    return null
  }
}

async function fonts() {
  let weights = [500, 700, 800] as const
  return Promise.all(
    weights.map(async (weight) => ({
      name: 'Inter',
      data: await readFile(
        path.join(OG_DIR, `fonts/inter-latin-${weight}-normal.woff`),
      ),
      weight,
      style: 'normal' as const,
    })),
  )
}

function Logo({ size, color = G }: { size: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <path
        d="m78.96 27.986-1.674-5.042a4.996 4.996 0 0 0-4.646-3.406l-1.237-3.724C66.402.747 48.031-4.884 35.445 4.792l-15.067 11.58C8.942 25.164 6.44 41.394 14.696 53.222l26.206 37.53a21.817 21.817 0 0 0 24.614 8.165l9.576-3.18c11.357-3.784 17.506-16.048 13.747-27.414l-.623-1.875a4.996 4.996 0 0 0 1.686-5.509l-1.674-5.04a4.996 4.996 0 0 0 1.687-5.51l-6.308-18.997a4.996 4.996 0 0 0-4.647-3.406zm-9.729 34.22 1.674 5.041a4.996 4.996 0 0 0 4.646 3.407l.623 1.875a8.35 8.35 0 0 1-5.288 10.544l-9.576 3.18a8.387 8.387 0 0 1-9.465-3.141l-26.207-37.53c-4.174-5.98-2.91-14.185 2.872-18.63l15.068-11.58c5.307-4.079 13.051-1.704 15.16 4.648l1.237 3.724a4.996 4.996 0 0 0-1.686 5.508l1.674 5.042a4.996 4.996 0 0 0-1.686 5.509L64.585 58.8a4.996 4.996 0 0 0 4.646 3.406zm-7.776-34.005a1.67 1.67 0 0 1 1.058-2.109l9.498-3.154a1.67 1.67 0 0 1 2.109 1.058l1.577 4.75-12.665 4.204zM85.68 64.1l-9.5 3.154a1.67 1.67 0 0 1-2.108-1.058l-1.577-4.75 12.665-4.205 1.577 4.75A1.67 1.67 0 0 1 85.68 64.1zm1.07-12.66a1.67 1.67 0 0 1-1.058 2.11L69.86 58.805a1.67 1.67 0 0 1-2.11-1.057L61.444 38.75a1.67 1.67 0 0 1 1.057-2.109l15.832-5.256a1.67 1.67 0 0 1 2.108 1.057z"
        fill={color}
      />
    </svg>
  )
}

/** Fenêtre de navigateur avec une capture de l'app web. */
function BrowserWindow({ src, width }: { src: string; width: number }) {
  let barHeight = 34
  let height = Math.round((width * 1600) / 2560)
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width,
        borderRadius: 16,
        overflow: 'hidden',
        background: '#1c1f26',
        border: '1px solid #2a2e35',
        boxShadow: '0 30px 80px rgba(0,0,0,0.55)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          height: barHeight,
          paddingLeft: 16,
          gap: 8,
        }}
      >
        {['#ff5f57', '#febc2e', '#28c840'].map((color) => (
          <div
            key={color}
            style={{
              width: 11,
              height: 11,
              borderRadius: 999,
              background: color,
            }}
          />
        ))}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginLeft: 18,
            height: 20,
            paddingLeft: 12,
            paddingRight: 40,
            borderRadius: 999,
            background: '#2a2e35',
            color: '#9aa3ab',
            fontSize: 12,
            fontWeight: 500,
          }}
        >
          app.epitranquille.com
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img
        src={src}
        width={width}
        height={height}
        style={{ objectFit: 'cover', objectPosition: 'top left' }}
      />
    </div>
  )
}

/** Téléphone (iPhone, îlot dynamique) avec une capture de l'app mobile. */
function Phone({ src, width }: { src: string; width: number }) {
  let bezel = Math.round(width * 0.035)
  let screenWidth = width - 2 * bezel
  let screenHeight = Math.round(screenWidth * 2.17)
  let radius = Math.round(width * 0.15)
  return (
    <div
      style={{
        display: 'flex',
        position: 'relative',
        padding: bezel,
        borderRadius: radius,
        background: '#0b0c0f',
        border: '2px solid #2a2e35',
        boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img
        src={src}
        width={screenWidth}
        height={screenHeight}
        style={{
          borderRadius: radius - bezel,
          objectFit: 'cover',
          objectPosition: 'top',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: bezel + Math.round(screenWidth * 0.035),
          left: bezel + Math.round(screenWidth * 0.35),
          width: Math.round(screenWidth * 0.3),
          height: Math.round(screenWidth * 0.085),
          borderRadius: 999,
          background: '#000',
        }}
      />
    </div>
  )
}

/** Vignette d'un tutoriel vidéo avec un bouton lecture. */
function VideoCard({ src, width }: { src: string | null; width: number }) {
  let height = Math.round((width * 9) / 16)
  return (
    <div
      style={{
        display: 'flex',
        position: 'relative',
        width,
        height,
        borderRadius: 24,
        overflow: 'hidden',
        background: '#1c1f26',
        border: '2px solid #2a2e35',
        boxShadow: '0 30px 80px rgba(0,0,0,0.55)',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
        <img
          src={src}
          width={width}
          height={height}
          style={{ position: 'absolute', top: 0, left: 0, objectFit: 'cover' }}
        />
      ) : (
        <Logo size={140} color="#2a2e35" />
      )}
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          right: 24,
          bottom: 24,
          alignItems: 'center',
          justifyContent: 'center',
          width: 84,
          height: 84,
          borderRadius: 999,
          background: G,
          boxShadow: '0 12px 40px rgba(0,0,0,0.45)',
        }}
      >
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          style={{ marginLeft: 5 }}
        >
          <path
            d="M6 4.5v15a1 1 0 0 0 1.53.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 6 4.5z"
            fill="#fff"
          />
        </svg>
      </div>
    </div>
  )
}

export interface OgImageOptions {
  /** Accroche principale (2 à 3 lignes maximum). */
  title: string
  /** Petit libellé vert au-dessus de l'accroche (« Guide », « Tutoriel »…). */
  eyebrow?: string
  /** Ligne sous l'accroche. */
  subtitle?: string
  /** Capture de l'app mobile, au premier plan. */
  mobile?: MobileScreen
  /** Capture de l'app web, derrière le téléphone. */
  web?: WebScreen
  /** Vignette d'une vidéo (URL distante) : remplace les captures. */
  video?: string
}

function titleSize(title: string) {
  if (title.length > 64) return 46
  if (title.length > 44) return 52
  if (title.length > 26) return 60
  return 68
}

export async function ogImage({
  title,
  eyebrow,
  subtitle = 'Le registre EPI des pros de la montagne, sur le web et mobile',
  mobile = 'accueil',
  web = 'web-dashboard',
  video,
}: OgImageOptions) {
  let [mobileSrc, webSrc, videoSrc, fontData] = await Promise.all([
    video ? null : dataUrl(`screens/${mobile}.jpg`),
    video ? null : dataUrl(`screens/${web}.jpg`),
    video ? remoteDataUrl(video) : null,
    fonts(),
  ])

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        fontFamily: 'Inter',
        color: '#fff',
        background: DARK,
        backgroundImage: `radial-gradient(circle at 82% 10%, #1f5440 0%, #16352a 28%, ${DARK} 68%)`,
      }}
    >
      {/* Visuels à droite */}
      {video !== undefined ? (
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            top: 145,
            left: 640,
          }}
        >
          <VideoCard src={videoSrc} width={520} />
        </div>
      ) : (
        <>
          <div
            style={{
              display: 'flex',
              position: 'absolute',
              top: 92,
              left: 700,
            }}
          >
            <BrowserWindow src={webSrc!} width={640} />
          </div>
          <div
            style={{
              display: 'flex',
              position: 'absolute',
              top: 196,
              left: 612,
            }}
          >
            <Phone src={mobileSrc!} width={228} />
          </div>
        </>
      )}

      {/* Texte à gauche */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 600,
          height: '100%',
          padding: '64px 0 60px 72px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Logo size={46} />
          <div
            style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.01em' }}
          >
            EPI Tranquille
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {eyebrow && (
            <div
              style={{
                display: 'flex',
                marginBottom: 18,
                fontSize: 21,
                fontWeight: 700,
                color: G,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              {eyebrow}
            </div>
          )}
          <div
            style={{
              display: 'flex',
              fontSize: titleSize(title),
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 24,
              fontSize: 24,
              fontWeight: 500,
              lineHeight: 1.35,
              color: '#c4cec9',
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 20,
            fontWeight: 500,
            color: '#8f9a95',
          }}
        >
          <div style={{ display: 'flex', color: '#fff', fontWeight: 700 }}>
            epitranquille.com
          </div>
          <div style={{ display: 'flex' }}>· Web · iPhone · Android</div>
        </div>
      </div>
    </div>,
    { ...OG_SIZE, fonts: fontData },
  )
}
