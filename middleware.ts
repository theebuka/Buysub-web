// ============================================================
// BUYSUB — One deployment, a page set per subdomain
// ============================================================
// The domain plan, by the host's first label (so partner.localhost and
// admin.localhost work in development too):
//
//   partner.*  the partner programme: / → /partners, /apply, /dashboard/*
//   admin.*    the console: /x → /admin/x
//   www.*, buysub.ng   the landing page at / (app/page.tsx)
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
import { SHARED, under, placeOf } from './lib/surface'

// Every top-level route in app/, plus "c". Any other single segment on the
// app host is a product slug. The API refuses these as slugs
// (RESERVED_PRODUCT_SLUGS in buysub-api-deploy): keep the two in step.
const ROUTES = new Set([
  'account', 'admin', 'c', 'cart', 'checkout', 'dashboard', 'help', 'login', 'order', 'partner',
  'partners', 'reset-password', 'saved', 'shop', 'signup', 'privacy', 'contact',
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

// The same path on a sibling host: partner.buysub.ng → app.buysub.ng.
function moveTo(req: NextRequest, label: string, pathname: string) {
  const url = req.nextUrl.clone()
  const host = req.headers.get('host') || url.host                     // keeps a dev port
  url.host = [label, ...host.split('.').slice(1)].join('.')
  url.pathname = pathname
  return NextResponse.redirect(url, 307)
}

function partnerHost(req: NextRequest, path: string) {
  const page = partnerPath(path)
  if (page) return rewrite(req, page)
  const place = placeOf(path)
  if (!place) return NextResponse.next()                                   // sign-in and the like
  if (place.surface === 'partner') return moveTo(req, 'partner', place.address)   // old /partner/x
  return moveTo(req, place.surface === 'admin' ? 'admin' : 'app', place.address)
}

function adminHost(req: NextRequest, path: string) {
  if (SHARED.some(b => under(path, b))) return NextResponse.next()
  if (under(path, '/admin')) return moveTo(req, 'admin', path.slice('/admin'.length) || '/')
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
  if (label === 'partner') return partnerHost(req, path)
  if (label === 'admin') return adminHost(req, path)
  // app.*: the partner and admin pages have their own hosts now. Other
  // hosts (localhost, previews) have none, and keep serving them.
  if (label === 'app') {
    const place = placeOf(path)
    if (place && place.surface !== 'app') return moveTo(req, place.surface, place.address)
  }
  // The landing host keeps "/" for the landing page; the rest is as below.
  if ((label === 'www' || hostname === 'buysub.ng') && path === '/') return NextResponse.next()
  return shopHost(req, path)
}

export const config = {
  // Pages only: not Next's own files or anything with an extension.
  matcher: ['/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)'],
}
