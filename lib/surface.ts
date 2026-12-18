// ============================================================
// BUYSUB — Which host serves a page, and its address there
// ============================================================
// One deployment answers on three hosts (middleware.ts):
//
//   app.buysub.ng       the shop and the customer account
//   partner.buysub.ng   /partners at /, /partners/apply at /apply, /partner/* at /dashboard/*
//   admin.buysub.ng     /admin/* at /*
//
// Code keeps linking to the page's route in app/ (lib/routes.ts). Links go
// through addressFor (components/AppLink.tsx, useHref in lib/routePath.tsx),
// which turns the route into its address on the host showing it, or an
// absolute URL on the host that owns the page. Pure functions only: the
// middleware imports this file too.

import { SITE_URL } from './config'

export type Surface = 'app' | 'partner' | 'admin'

/** Pages every host serves as they are: sign-in and the payment return. */
export const SHARED = ['/login', '/signup', '/reset-password', '/order/verify']

export const under = (path: string, base: string) => path === base || path.startsWith(base + '/')

/** The surface a host serves, by its first label, so partner.localhost works in development. */
export function surfaceOfHost(hostname: string): Surface {
  const label = hostname.split('.')[0].toLowerCase()
  return label === 'partner' || label === 'admin' ? label : 'app'
}

/** A page's surface and its address there, from its route. Shared pages: null. */
export function placeOf(route: string): { surface: Surface; address: string } | null {
  if (SHARED.some(b => under(route, b))) return null
  if (under(route, '/admin')) return { surface: 'admin', address: route.slice('/admin'.length) || '/' }
  if (route === '/partners') return { surface: 'partner', address: '/' }
  if (under(route, '/partners/apply')) return { surface: 'partner', address: route.slice('/partners'.length) }
  if (under(route, '/partners/dashboard')) return { surface: 'partner', address: '/dashboard' + route.slice('/partners/dashboard'.length) }
  if (under(route, '/partner')) return { surface: 'partner', address: '/dashboard' + route.slice('/partner'.length) }
  return { surface: 'app', address: route }
}

// The partner and admin hosts sit beside the app host: app.buysub.ng gives
// partner.buysub.ng and admin.buysub.ng. Any other site URL (localhost,
// a preview) has no separate hosts, and every page stays on the one host.
function sibling(label: string): string | null {
  try {
    const u = new URL(SITE_URL)
    if (!u.hostname.startsWith('app.')) return null
    u.hostname = label + u.hostname.slice('app'.length)
    return u.origin
  } catch { return null }
}

export const ORIGINS: Record<Surface, string | null> = {
  app: SITE_URL,
  partner: sibling('partner'),
  admin: sibling('admin'),
}

const split = (href: string) => {
  const cut = href.search(/[?#]/)
  return cut < 0 ? [href, ''] : [href.slice(0, cut), href.slice(cut)]
}

function on(from: Surface, to: Surface, address: string, fallback: string): string {
  if (to === from) return address
  const origin = ORIGINS[to]
  return origin ? origin + address : fallback
}

/**
 * The href for an in-app route, seen from a page on `from`. Anything that
 * isn't a site path ("?page=2", "#x", "https://…") comes back unchanged.
 * A shared page with ?next= goes to the host that owns `next`, so "Partner
 * sign in" signs in on the partner host and lands on its portal.
 */
export function addressFor(from: Surface, href: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href
  const [route, rest] = split(href)
  const place = placeOf(route)
  if (place) return on(from, place.surface, place.address + rest, href)

  const url = new URL(href, 'http://x')
  const next = url.searchParams.get('next')
  if (!next || !next.startsWith('/') || next.startsWith('//')) return href
  const [nextRoute, nextRest] = split(next)
  const target = placeOf(nextRoute)
  if (!target) return href
  url.searchParams.set('next', target.address + nextRest)
  return on(from, target.surface, url.pathname + url.search + url.hash, href)
}
