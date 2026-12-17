// ============================================================
// BUYSUB — One deployment, a page set per subdomain
// ============================================================
// The domain plan: partner.buysub.ng serves the partner programme and
// admin.buysub.ng the console, from this same deployment. This picks the
// pages by the host's first label, so it also works on partner.localhost
// and admin.localhost in development. Every other host (app.buysub.ng,
// buysub.ng, previews, localhost) is untouched.
//
// Today's in-app links (/partner/..., /partners/..., /admin/...) keep
// working on the new hosts; the clean addresses below are added beside them.

import { NextResponse, type NextRequest } from 'next/server'

// Pages every host serves as they are: sign-in and the payment return.
const SHARED = ['/login', '/signup', '/reset-password', '/order/verify']
const under = (path: string, base: string) => path === base || path.startsWith(base + '/')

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

export function middleware(req: NextRequest) {
  const label = (req.headers.get('host') || '').split('.')[0].toLowerCase()
  const path = req.nextUrl.pathname
  const target = label === 'partner' ? partnerPath(path) : label === 'admin' ? adminPath(path) : null
  if (!target) return NextResponse.next()
  const url = req.nextUrl.clone()
  url.pathname = target
  return NextResponse.rewrite(url)
}

export const config = {
  // Pages only: not Next's own files or anything with an extension.
  matcher: ['/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)'],
}
