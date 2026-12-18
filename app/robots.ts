import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { SITE_URL } from '@/lib/config'
import { ORIGINS, surfaceOfHost } from '@/lib/surface'

// One file answers for every host (middleware.ts), so it reads the host.
// The console stays out of search entirely; on the partner host only the
// programme page and the application are public. On the app host, private
// and transactional pages stay out. '/partner$' and '/partner/' block the
// portal without blocking the /partners landing page (hosts without their
// own partner host still serve both).
export const runtime = 'edge'
export const dynamic = 'force-dynamic'

export default function robots(): MetadataRoute.Robots {
  const surface = surfaceOfHost((headers().get('host') || '').split(':')[0])
  if (surface === 'admin') return { rules: [{ userAgent: '*', disallow: '/' }] }
  if (surface === 'site') return { rules: [{ userAgent: '*', allow: '/' }], sitemap: `${ORIGINS.site || SITE_URL}/sitemap.xml` }
  if (surface === 'partner') {
    return { rules: [{ userAgent: '*', allow: '/', disallow: ['/dashboard', '/login', '/signup', '/reset-password', '/order/'] }] }
  }
  return {
    rules: [{
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin', '/account', '/dashboard', '/partner$', '/partner/', '/partners/dashboard',
        '/cart', '/checkout', '/order/', '/login', '/reset-password', '/saved',
      ],
    }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
