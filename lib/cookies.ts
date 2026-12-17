// ============================================================
// BUYSUB — Cookies that can be shared across buysub.ng subdomains
// ============================================================
// The domain plan puts the shop, the partner area and the admin console on
// their own subdomains (app., partner., admin.). localStorage is per host, so
// a session kept there signs you out every time you cross between them.
// These cookies are host-only until NEXT_PUBLIC_COOKIE_DOMAIN is set (e.g.
// ".buysub.ng" in the Pages settings), and then shared by every host under
// that domain. Hosts outside it (localhost, *.pages.dev previews) stay
// host-only, so a preview never writes a buysub.ng cookie.
//
// Once that domain is set the session goes to every host under it, so set
// it only when all of them are ours (Framer still serves buysub.ng today).

'use client'

const MAX_AGE = 400 * 24 * 60 * 60   // the longest browsers keep a cookie
const CHUNK = 3500                     // per cookie; browsers cap name + value near 4096

/** The shared domain, when this page is on a host under it. */
export function cookieDomain(): string | undefined {
  const d = (process.env.NEXT_PUBLIC_COOKIE_DOMAIN || '').trim()
  if (!d || typeof window === 'undefined') return undefined
  const bare = d.replace(/^\./, '')
  const host = window.location.hostname
  return host === bare || host.endsWith('.' + bare) ? '.' + bare : undefined
}

function jar(): Map<string, string> {
  const out = new Map<string, string>()
  if (typeof document === 'undefined') return out
  for (const part of document.cookie.split(';')) {
    const i = part.indexOf('=')
    if (i < 0) continue
    const name = part.slice(0, i).trim()
    try { out.set(name, decodeURIComponent(part.slice(i + 1).trim())) } catch { /* not ours */ }
  }
  return out
}

function write(name: string, value: string, maxAge: number, domain?: string) {
  const secure = typeof location !== 'undefined' && location.protocol === 'https:' ? ';Secure' : ''
  document.cookie = `${name}=${encodeURIComponent(value)};path=/;max-age=${maxAge};SameSite=Lax${domain ? `;domain=${domain}` : ''}${secure}`
}

export function getCookie(name: string): string | null {
  return jar().get(name) ?? null
}

export function setCookie(name: string, value: string, maxAgeSeconds = MAX_AGE) {
  if (typeof document === 'undefined') return
  const domain = cookieDomain()
  // A host-only copy from before the domain was set would shadow the shared one.
  if (domain) write(name, '', 0)
  write(name, value, maxAgeSeconds, domain)
}

export function deleteCookie(name: string) {
  if (typeof document === 'undefined') return
  write(name, '', 0)
  const domain = cookieDomain()
  if (domain) write(name, '', 0, domain)
}

// ── Supabase session storage ────────────────────────────────────
// A session (tokens plus the user record) can pass 4KB, so it's stored as
// base64 in `key`, or split over `key.0`, `key.1`, … when longer.

function toB64(s: string) { return btoa(unescape(encodeURIComponent(s))) }
function fromB64(s: string) { return decodeURIComponent(escape(atob(s))) }

function chunkNames(key: string, cookies: Map<string, string>) {
  const names: string[] = []
  for (let i = 0; cookies.has(`${key}.${i}`); i++) names.push(`${key}.${i}`)
  return names
}

function clearSession(key: string) {
  const cookies = jar()
  if (cookies.has(key)) deleteCookie(key)
  for (const n of chunkNames(key, cookies)) deleteCookie(n)
}

export const sessionCookieStorage = {
  getItem(key: string): string | null {
    if (typeof document === 'undefined') return null
    const cookies = jar()
    const whole = cookies.get(key)
    const raw = whole ?? (chunkNames(key, cookies).map(n => cookies.get(n)).join('') || null)
    if (raw) {
      try { return fromB64(raw) } catch { clearSession(key); return null }
    }
    // Sessions from before this change live in localStorage: move them
    // across once, so nobody is signed out by the switch.
    try {
      const old = localStorage.getItem(key)
      if (old != null) {
        sessionCookieStorage.setItem(key, old)
        localStorage.removeItem(key)
        return old
      }
    } catch { /* storage blocked */ }
    return null
  },
  setItem(key: string, value: string) {
    if (typeof document === 'undefined') return
    clearSession(key)
    const enc = toB64(value)
    if (enc.length <= CHUNK) { setCookie(key, enc); return }
    for (let i = 0; i * CHUNK < enc.length; i++) setCookie(`${key}.${i}`, enc.slice(i * CHUNK, (i + 1) * CHUNK))
  },
  removeItem(key: string) {
    if (typeof document === 'undefined') return
    clearSession(key)
    try { localStorage.removeItem(key) } catch { /* storage blocked */ }
  },
}
