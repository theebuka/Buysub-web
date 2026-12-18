'use client'

// ============================================================
// BUYSUB — Which page is showing, whatever the address says
// ============================================================
// On partner.buysub.ng and admin.buysub.ng, middleware.ts serves /partners,
// /admin/... under shorter addresses, so usePathname() (the address) no
// longer names the page: partner.buysub.ng/apply is app/partners/apply.
// Chrome that depends on the page (header and footer, maintenance page,
// chat, theme, active nav) reads useRoutePath() instead. Code that builds a
// URL for the address bar (router.replace with filters) keeps usePathname().

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { usePathname, useSelectedLayoutSegments } from 'next/navigation'
import { addressFor, surfaceOfHost, type Surface } from './surface'

const RoutePath = createContext<string | null>(null)
const SurfaceCtx = createContext<Surface | null>(null)

/**
 * The page's route from app/, e.g. "/partners/apply" or "/admin/orders/BS-1".
 * Route groups like "(console)" are dropped. Only correct in a component the
 * root layout renders directly (segments are relative to the nearest layout).
 */
export function useRootRoutePath(): string {
  const segs = useSelectedLayoutSegments()
  return '/' + segs.filter(s => !s.startsWith('(') && !s.startsWith('__')).map(s => decodeURIComponent(s)).join('/')
}

/**
 * The surface showing this page, from the host name. Most pages are
 * prerendered once for every host, so the server render (and the first
 * client render, which must match it) can't know the host and uses the app
 * host's links. After mount the host decides, and React updates the hrefs.
 */
export function useHostSurface(): Surface {
  const [surface, setSurface] = useState<Surface>('app')
  useEffect(() => setSurface(surfaceOfHost(window.location.hostname)), [])
  return surface
}

/** AppShell provides the route and the surface to everything below it. */
export function RoutePathProvider({ value, surface, children }: { value: string; surface: Surface; children: ReactNode }) {
  return (
    <RoutePath.Provider value={value}>
      <SurfaceCtx.Provider value={surface}>{children}</SurfaceCtx.Provider>
    </RoutePath.Provider>
  )
}

/** Which host this page is on: app, partner or admin. */
export function useSurface(): Surface {
  return useContext(SurfaceCtx) ?? 'app'
}

/**
 * Turns a route from lib/routes.ts into the href for this host (lib/surface.ts).
 * AppLink applies it to every link; use it for router.push and
 * window.location with a route. Never pass it usePathname(), which is
 * already an address.
 */
export function useHref(): (route: string) => string {
  const surface = useSurface()
  return useCallback((route: string) => addressFor(surface, route), [surface])
}

/** The page's route: from AppShell if inside it, else the root layout's segments. */
export function useRoutePath(): string {
  const provided = useContext(RoutePath)
  const fromRoot = useRootRoutePath()
  const address = usePathname()
  return provided ?? (fromRoot !== '/' ? fromRoot : address || '/')
}
