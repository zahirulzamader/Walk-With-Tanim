import { headers } from 'next/headers'

// Your main public address. Used when the site runs on Vercel and no other address is configured.
const PRODUCTION_URL = 'https://walk-with-tanim.vercel.app'

function resolveFallbackSiteUrl(): string {
  // 1. An address you set yourself (e.g. a custom domain) always wins.
  const explicit = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL
  if (explicit) return explicit
  // 2. Vercel provides the project's main domain automatically.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  // 3. On Vercel without the variable above, use the main address.
  //    (Never use VERCEL_URL here: it is a temporary per-deployment address.)
  if (process.env.VERCEL) return PRODUCTION_URL
  // 4. Local development.
  return 'http://localhost:3000'
}

// Canonical fallback used at build time and when no request headers are available.
export const FALLBACK_SITE_URL = resolveFallbackSiteUrl()

/**
 * Resolve the live site origin at request time.
 * Prefers the forwarded host (correct on the deployed/custom domain),
 * falling back to NEXTAUTH_URL / the known deployment URL.
 */
export async function getSiteUrl(): Promise<string> {
  try {
    const h = await headers()
    const host = h.get('x-forwarded-host') || h.get('host')
    if (host) {
      const proto = h.get('x-forwarded-proto') || 'https'
      return `${proto}://${host}`
    }
  } catch {
    // headers() unavailable (e.g. fully static context) — use fallback
  }
  return FALLBACK_SITE_URL.replace(/\/$/, '')
}
