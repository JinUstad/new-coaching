import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Lazy-initialised Supabase clients.
// Avoids crashing at build / page-data-collection time on Vercel
// when env vars are not yet injected.

let _supabase: SupabaseClient | null = null
let _supabaseAdmin: SupabaseClient | null = null

function getSupabaseUrl(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_URL || ''
}

function getSupabaseAnonKey(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
}

function getSupabaseServiceKey(): string {
  return process.env.SUPABASE_SERVICE_ROLE_KEY || ''
}

/** Public client – used in Server Components (read access via RLS) */
export function getSupabase(): SupabaseClient {
  if (!_supabase) {
    const url = getSupabaseUrl()
    const key = getSupabaseAnonKey()
    if (!url || !key) {
      throw new Error(
        'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. ' +
        'Set them in your Vercel Environment Variables.'
      )
    }
    _supabase = createClient(url, key)
  }
  return _supabase
}

/** Service-role client – used in API routes / cron for full CRUD.
 *  Falls back to anon client if service key is not configured. */
export function getSupabaseAdmin(): SupabaseClient {
  if (!_supabaseAdmin) {
    const url = getSupabaseUrl()
    const serviceKey = getSupabaseServiceKey()
    if (serviceKey && url) {
      _supabaseAdmin = createClient(url, serviceKey, {
        auth: { persistSession: false },
      })
    } else {
      // Fallback to public client
      _supabaseAdmin = getSupabase()
    }
  }
  return _supabaseAdmin
}

// ── Backward-compatible named exports (getter-based) ──
// These are accessed as properties but call the lazy initialiser.
// Existing code that does `import { supabase } from './supabase'` keeps working.

export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    return (getSupabase() as any)[prop]
  },
})

export const supabaseAdmin = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    return (getSupabaseAdmin() as any)[prop]
  },
})
