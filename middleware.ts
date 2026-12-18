// ============================================================
// BUYSUB — One deployment, a page set per subdomain
// ============================================================
// The domain plan, by the host's first label (so partner.localhost and
// admin.localhost work in development too):
//
//   partner.*  the partner programme: / → /partners, /apply, /dashboard/*
//   admin.*    the console: /x → /admin/x
//   buysub.ng  the landing page at / (app/page.tsx), /help, /contact,
//              /privacy, /terms, /refunds. www.* goes to the bare domain. The rest goes
//              where it lives now, including Framer's old addresses
//              (/shop?ref= to the shop, /partners, /privacy-policy, /blog).
//   anything else (app.buysub.ng, previews, localhost)   the shop at /:
//              / → /shop, /c/<category> → /shop/c/<category>,
//              /<slug> → /shop/<slug>. The old /shop addresses redirect.
//
// The page files stay where they are; only the addresses change. Links keep
// naming the page's route and AppLink turns it into this host's address
// (lib/surface.ts). Old addresses redirect to the new ones: /admin/x on the
// admin host, /partner/x on the partner host, and on app.* the partner and
// admin pages go to their own hosts. Those are 307s for now, so turning
// them off again isn't held up by browsers' redirect caches.

import { NextResponse, type NextRequest } from 'next/server'
import { SHARED, SITE_PAGES, under, placeOf, surfaceOfHost, ORIGINS, type Surface } from './lib/surface'

// Every top-level route in app/, plus "c". Any other single segment on the
// app host is a product slug. The API refuses these as slugs
// (RESERVED_PRODUCT_SLUGS in buysub-api-deploy): keep the two in step.
const ROUTES = new Set([
  'account', 'admin', 'c', 'cart', 'checkout', 'dashboard', 'help', 'login', 'order', 'partner',
  'partners', 'reset-password', 'saved', 'shop', 'signup', 'privacy', 'contact', 'terms', 'refunds',
])

// Addresses on the partner host → page routes. Null: not a partner page.
function partnerPath(path: string): string | null {
  if (path === '/') return '/partners'
  if (under(path, '/apply')) return '/partners' + path
  if (under(path, '/dashboard')) return '/partner' + path.slice('/dashboard'.length)
  return null
}

function rewrite(req: NextRequest, pathname: string) {
  const url = req.nextUrl.clone()
  url.pathname = pathname
  return NextResponse.rewrite(url)
}

// The host serving a surface, beside this one: partner.buysub.ng gives
// app.buysub.ng, admin.buysub.ng and buysub.ng (and the same under localhost).
function hostFor(req: NextRequest, surface: Surface): string {
  const host = req.headers.get('host') || req.nextUrl.host                 // keeps a dev port
  const parts = host.split('.')
  const base = ['www', 'app', 'partner', 'admin'].includes(parts[0].toLowerCase()) ? parts.slice(1).join('.') : host
  if (surface === 'site') return ORIGINS.site ? new URL(ORIGINS.site).host : base
  return `${surface}.${base}`
}

function moveTo(req: NextRequest, surface: Surface, pathname: string) {
  const url = req.nextUrl.clone()
  url.host = hostFor(req, surface)
  url.pathname = pathname
  return NextResponse.redirect(url, 307)
}

// Framer's addresses on buysub.ng, and where they went.
function framerPath(path: string): [Surface, string] | null {
  if (under(path, '/shop')) return ['app', path.slice('/shop'.length) || '/']
  if (path === '/privacy-policy') return ['site', '/privacy']
  if (under(path, '/blog')) return ['site', '/']
  if (path === '/internal/receipt') return ['admin', '/receipt']
  return null
}

function siteHost(req: NextRequest, path: string, label: string) {
  // www.buysub.ng → buysub.ng. (In development the landing host is
  // www.localhost itself, as a bare "localhost" is the app.)
  const canonical = hostFor(req, 'site')
  if (label === 'www' && !canonical.startsWith('www.')) return moveTo(req, 'site', path)
  if (path === '/' || SITE_PAGES.some(b => under(path, b))) return NextResponse.next()
  const old = framerPath(path)
  if (old) return moveTo(req, old[0], old[1])
  const place = placeOf(path)
  if (!place) return moveTo(req, 'app', path)                              // sign-in lives on the app host
  return moveTo(req, place.surface, place.address)
}

function partnerHost(req: NextRequest, path: string) {
  const page = partnerPath(path)
  if (page) return rewrite(req, page)
  const place = placeOf(path)
  if (!place) return NextResponse.next()                                   // sign-in and the like
  if (place.surface === 'partner') return moveTo(req, 'partner', place.address)   // old /partner/x
  // Help and legal pages stay on the app host until the landing host is ours.
  return moveTo(req, place.surface === 'site' && !ORIGINS.site ? 'app' : place.surface, place.address)
}

function adminHost(req: NextRequest, path: string) {
  if (SHARED.some(b => under(path, b))) return NextResponse.next()
  if (under(path, '/admin')) return moveTo(req, 'admin', path.slice('/admin'.length) || '/')
  if (SITE_PAGES.some(b => under(path, b))) return moveTo(req, ORIGINS.site ? 'site' : 'app', path)
  return rewrite(req, path === '/' ? '/admin' : '/admin' + path)
}

function shopHost(req: NextRequest, path: string) {
  // Old addresses: one permanent hop to the new one, query kept.
  if (under(path, '/shop')) {
    const rest = path.slice('/shop'.length)            // "", "/c/ai", "/netflix"
    const url = req.nextUrl.clone()
    url.pathname = rest || '/'
    return NextResponse.redirect(url, 308)
  }
  if (path === '/') return rewrite(req, '/shop')
  if (under(path, '/c')) return path === '/c' ? rewrite(req, '/shop') : rewrite(req, '/shop' + path)
  const seg = path.split('/')[1]
  if (path.split('/').length === 2 && seg && !ROUTES.has(seg)) return rewrite(req, '/shop' + path)
  return NextResponse.next()
}

export function middleware(req: NextRequest) {
  const hostname = (req.headers.get('host') || '').split(':')[0].toLowerCase()
  const label = hostname.split('.')[0]
  const path = req.nextUrl.pathname
  const surface = surfaceOfHost(hostname)
  if (surface === 'partner') return partnerHost(req, path)
  if (surface === 'admin') return adminHost(req, path)
  if (surface === 'site') return siteHost(req, path, label)
  // app.*: the partner and admin pages have their own hosts now, and the
  // help, contact and legal pages too once the landing host is ours. Other
  // hosts (localhost, previews) have none, and keep serving them.
  if (label === 'app') {
    const place = placeOf(path)
    if (place && place.surface !== 'app' && ORIGINS[place.surface]) return moveTo(req, place.surface, place.address)
  }
  return shopHost(req, path)
}

export const config = {
  // Pages only: not Next's own files or anything with an extension.
  matcher: ['/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)'],
}
