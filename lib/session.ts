// ============================================================
// BUYSUB — Session access for surfaces without their own client
// ============================================================
// Supabase access tokens last an hour. The hand-rolled localStorage readers
// treated an expired access token as "logged out" and deleted the stored
// session, which also threw away the refresh token, so staff and customers
// were signed out every hour. getSession() refreshes an expired token instead.

'use client'

import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { sessionCookieStorage } from './cookies'

let client: SupabaseClient | null = null

function getClient(): SupabaseClient {
  if (!client) {
    client = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      // In cookies, not localStorage, so one sign-in can cover every
      // buysub.ng subdomain (lib/cookies.ts).
      { auth: { storage: sessionCookieStorage } },
    )
  }
  return client
}

/** A valid access token (refreshed if needed), or '' when signed out. */
export async function getAccessToken(): Promise<string> {
  try {
    const { data } = await getClient().auth.getSession()
    return data.session?.access_token || ''
  } catch {
    return ''
  }
}

/** The shared client, for auth calls that need more than a token. */
export function getSupabase(): SupabaseClient {
  return getClient()
}

/** Signs out locally and on Supabase. Never throws. */
export async function signOut(): Promise<void> {
  try { await getClient().auth.signOut() } catch { /* already signed out */ }
}
