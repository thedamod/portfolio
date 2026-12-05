export const socialImageWidth = 1200
export const socialImageHeight = 630

const fallbackOrigin = 'https://damod.space'

export function getSiteOrigin() {
  if (typeof window !== 'undefined') {
    return window.location.origin
  }

  if (process.env.SITE_URL) {
    return process.env.SITE_URL
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }

  return fallbackOrigin
}

export function getOgImageUrl(card: string) {
  return new URL(`/social/${card}.png`, getSiteOrigin()).href
}
