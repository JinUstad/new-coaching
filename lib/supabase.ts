import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key'

// Public client – used in Server Components (read access via RLS)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Service-role client – used in API routes / cron for full CRUD
// This must ONLY be used server-side (API routes, route handlers)
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

export const supabaseAdmin = supabaseServiceKey
  ? createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false },
    })
  : supabase // fallback to anon if service key not configured
