import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Lazy-initialised Supabase clients.
//
// The site must run (locally or at build time) WITHOUT Supabase keys. When the
// keys are missing we hand out a "not configured" client instead of throwing:
// every query resolves to `{ data: null, error }` exactly like a failed
// Supabase request, so read-only pages render their empty states and only the
// features that genuinely need the database (forms, admin, certificates, cron)
// report that Supabase is not configured.

let _supabase: SupabaseClient | null = null
let _supabaseAdmin: SupabaseClient | null = null
let _unconfigured: SupabaseClient | null = null
let _warned = false

function getSupabaseUrl(): string {
  return (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim()
}

function getSupabaseAnonKey(): string {
  return (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim()
}

function getSupabaseServiceKey(): string {
  return (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim()
}

export function isSupabaseConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getSupabaseAnonKey())
}

export const SUPABASE_NOT_CONFIGURED = 'SUPABASE_NOT_CONFIGURED'

/**
 * A stand-in client whose every call chain (`.from().select().eq()...`,
 * `.rpc()`, `.storage.from()...`, `.auth.getUser()`) is awaitable and resolves
 * to a Supabase-style error result. Never throws.
 */
function getUnconfiguredClient(): SupabaseClient {
  if (_unconfigured) return _unconfigured

  const result = Object.freeze({
    data: null,
    count: null,
    status: 503,
    statusText: 'Supabase not configured',
    error: Object.freeze({
      message:
        'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY ' +
        '(and SUPABASE_SERVICE_ROLE_KEY for server writes) to enable this feature.',
      code: SUPABASE_NOT_CONFIGURED,
      details: null,
      hint: null,
    }),
  })

  const chain: any = new Proxy(function () {}, {
    get(_target, prop) {
      if (prop === 'then') {
        return (resolve: (v: unknown) => unknown, reject?: (e: unknown) => unknown) =>
          Promise.resolve(result).then(resolve, reject)
      }
      if (prop === 'catch' || prop === 'finally') {
        const p = Promise.resolve(result) as any
        return p[prop].bind(p)
      }
      if (typeof prop === 'symbol') return undefined
      return chain
    },
    apply() {
      if (!_warned) {
        _warned = true
        console.warn('[supabase] Keys not set — database features are disabled (pages still render).')
      }
      return chain
    },
  })

  _unconfigured = chain as SupabaseClient
  return _unconfigured
}

/** Public client – used in Server Components (read access via RLS) */
export function getSupabase(): SupabaseClient {
  if (!isSupabaseConfigured()) return getUnconfiguredClient()
  if (!_supabase) {
    _supabase = createClient(getSupabaseUrl(), getSupabaseAnonKey())
  }
  return _supabase
}

/** Service-role client – used in API routes / cron for full CRUD.
 *  Falls back to the anon client if the service key is not configured, and to
 *  the "not configured" client if Supabase is not configured at all. */
export function getSupabaseAdmin(): SupabaseClient {
  const url = getSupabaseUrl()
  const serviceKey = getSupabaseServiceKey()
  if (!url) return getUnconfiguredClient()
  if (!serviceKey) return getSupabase()
  if (!_supabaseAdmin) {
    _supabaseAdmin = createClient(url, serviceKey, {
      auth: { persistSession: false },
    })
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
