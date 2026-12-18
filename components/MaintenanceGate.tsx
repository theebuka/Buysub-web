'use client'

// Shows the maintenance page in place of the storefront while admins have
// maintenance mode on (Settings → Service switches). Staff, /admin and the
// sign-in pages pass through, so the site can be checked and switched back.
// MaintenanceStrip tells staff it's on.

import Link from '@/components/AppLink'
import { useRoutePath } from '@/lib/routePath'
import type { ReactNode } from 'react'
import { ButtonLink, EmptyState } from '@/components/ui'
import { useSiteStatus } from '@/lib/siteStatus'
import { useSession } from '@/lib/useSession'
import { ROUTES, isStaff } from '@/lib/routes'

// Contact and the legal pages stay readable: the maintenance page links to contact.
const EXEMPT = ['/admin', '/login', '/reset-password', '/contact', '/privacy', '/terms', '/refunds']

function Gate({ message, children }: { message: string; children: ReactNode }) {
  const session = useSession()
  if (session.status === 'loading') return null
  if (session.status === 'signed_in' && isStaff(session.user?.role)) return <>{children}</>
  return (
    <div style={{ maxWidth: 560, margin: '0 auto', padding: 'var(--bs-space-12) 0' }}>
      <EmptyState icon="tool" title="We’ll be back shortly"
        action={<ButtonLink href={ROUTES.contact} variant="secondary">Contact support</ButtonLink>}>
        {message || 'BuySub is down for planned maintenance. Your orders and wallet are safe. Please check back soon.'}
      </EmptyState>
    </div>
  )
}

/**
 * Staff skip the maintenance page, so without this nothing tells them it's
 * on: a strip across the top of every page, staff only, while it is.
 */
export function MaintenanceStrip() {
  const status = useSiteStatus()
  const session = useSession()
  const pathname = useRoutePath() || '/'
  if (!status.maintenance.enabled || session.status !== 'signed_in' || !isStaff(session.user?.role)) return null
  const onSettings = pathname.startsWith('/admin/settings')
  return (
    <div role="status" style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '4px var(--bs-space-3)',
      padding: 'var(--bs-space-2) var(--bs-page-gutter, 16px)', textAlign: 'center',
      background: 'var(--bs-badge-warning-bg)', color: 'var(--bs-badge-warning-fg)',
      borderBottom: '1px solid var(--bs-border-subtle)', fontSize: 'var(--bs-text-sm)', lineHeight: 1.4,
    }}>
      <span><strong style={{ fontWeight: 'var(--bs-weight-semibold)' as any }}>Maintenance mode is on.</strong> Customers see the maintenance page and can’t order. You see the site because you’re staff.</span>
      {!onSettings && <Link href="/admin/settings" style={{ color: 'inherit', fontWeight: 'var(--bs-weight-semibold)' as any, textDecoration: 'underline', textUnderlineOffset: 3 }}>Turn it off in Settings</Link>}
    </div>
  )
}

export default function MaintenanceGate({ children }: { children: ReactNode }) {
  const status = useSiteStatus()
  const pathname = useRoutePath() || '/'
  if (!status.maintenance.enabled || EXEMPT.some(p => pathname.startsWith(p))) return <>{children}</>
  return <Gate message={status.maintenance.message}>{children}</Gate>
}
