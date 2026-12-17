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
// The page files stay where they are; only the addresses change. In-app
// links (lib/routes.ts, lib/catalog.ts) use the new addresses.

import { NextResponse, type NextRequest } from 'next/server'

// Pages every host serves as they are: sign-in and the payment return.
const SHARED = ['/login', '/signup', '/reset-password', '/order/verify']
const under = (path: string, base: string) => path === base || path.startsWith(base + '/')

// Every top-level route in app/, plus "c". Any other single segment on the
// app host is a product slug. The API refuses these as slugs
// (RESERVED_PRODUCT_SLUGS in buysub-api-deploy): keep the two in step.
const ROUTES = new Set([
  'account', 'admin', 'c', 'cart', 'checkout', 'dashboard', 'help', 'login', 'order', 'partner',
  'partners', 'reset-password', 'saved', 'shop', 'signup', 'privacy', 'contact',
])

function partnerPath(path: string): string | null {
  if (['/partner', '/partners', ...SHARED].some(b => under(path, b))) return null
  if (path === '/') return '/partners'
  if (under(path, '/apply')) return '/partners' + path
  if (under(path, '/dashboard')) return '/partner' + path.slice('/dashboard'.length)
  return null
}

function adminPath(path: string): string | null {
  if (['/admin', ...SHARED].some(b => under(path, b))) return null
  return path === '/' ? '/admin' : '/admin' + path
}

function rewrite(req: NextRequest, pathname: string) {
  const url = req.nextUrl.clone()
  url.pathname = pathname
  return NextResponse.rewrite(url)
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
  if (label === 'partner') { const t = partnerPath(path); return t ? rewrite(req, t) : NextResponse.next() }
  if (label === 'admin') { const t = adminPath(path); return t ? rewrite(req, t) : NextResponse.next() }
  // The landing host keeps "/" for the landing page; the rest is as below.
  if ((label === 'www' || hostname === 'buysub.ng') && path === '/') return NextResponse.next()
  return shopHost(req, path)
}

export const config = {
  // Pages only: not Next's own files or anything with an extension.
  matcher: ['/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)'],
}
