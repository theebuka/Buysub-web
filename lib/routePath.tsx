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

import { createContext, useContext, type ReactNode } from 'react'
import { usePathname, useSelectedLayoutSegments } from 'next/navigation'

const RoutePath = createContext<string | null>(null)

/**
 * The page's route from app/, e.g. "/partners/apply" or "/admin/orders/BS-1".
 * Route groups like "(console)" are dropped. Only correct in a component the
 * root layout renders directly (segments are relative to the nearest layout).
 */
export function useRootRoutePath(): string {
  const segs = useSelectedLayoutSegments()
  return '/' + segs.filter(s => !s.startsWith('(') && !s.startsWith('__')).map(s => decodeURIComponent(s)).join('/')
}

/** AppShell provides the route to everything below it. */
export function RoutePathProvider({ value, children }: { value: string; children: ReactNode }) {
  return <RoutePath.Provider value={value}>{children}</RoutePath.Provider>
}

/** The page's route: from AppShell if inside it, else the root layout's segments. */
export function useRoutePath(): string {
  const provided = useContext(RoutePath)
  const fromRoot = useRootRoutePath()
  const address = usePathname()
  return provided ?? (fromRoot !== '/' ? fromRoot : address || '/')
}
