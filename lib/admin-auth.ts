import 'server-only'
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

/**
 * Minimal, dependency-free admin session for privileged dashboard features.
 *
 * Required environment variables (server-only, never NEXT_PUBLIC_):
 *   ADMIN_DASHBOARD_PASSWORD  – the administrator password
 *   ADMIN_SESSION_SECRET      – random string (>= 32 chars) used to sign sessions
 *
 * If either is missing, privileged endpoints fail closed (503).
 */

export const ADMIN_SESSION_COOKIE = 'dfd_admin_session'
const SESSION_TTL_SECONDS = 8 * 60 * 60 // 8 hours

function getSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET || ''
  return secret.length >= 32 ? secret : null
}

function getPassword(): string | null {
  const password = process.env.ADMIN_DASHBOARD_PASSWORD || ''
  return password.length >= 12 ? password : null
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(getSecret() && getPassword())
}

function sign(payload: string, secret: string): string {
  return createHmac('sha256', secret).update(payload).digest('base64url')
}

function safeEqual(a: string, b: string): boolean {
  // Hash first so lengths always match and comparison is constant-time.
  const ha = createHash('sha256').update(a).digest()
  const hb = createHash('sha256').update(b).digest()
  return timingSafeEqual(ha, hb)
}

export function verifyAdminPassword(candidate: string): boolean {
  const password = getPassword()
  if (!password || typeof candidate !== 'string') return false
  return safeEqual(candidate, password)
}

export function createSessionToken(): string {
  const secret = getSecret()
  if (!secret) throw new Error('Admin session secret is not configured')
  const now = Math.floor(Date.now() / 1000)
  const payload = Buffer.from(
    JSON.stringify({ iat: now, exp: now + SESSION_TTL_SECONDS, n: randomBytes(12).toString('base64url') })
  ).toString('base64url')
  return `${payload}.${sign(payload, secret)}`
}

export function isValidSessionToken(token: string | undefined | null): boolean {
  const secret = getSecret()
  if (!secret || !getPassword() || !token) return false
  const [payload, signature, extra] = token.split('.')
  if (!payload || !signature || extra !== undefined) return false
  if (!safeEqual(signature, sign(payload, secret))) return false
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    return typeof data.exp === 'number' && data.exp > Math.floor(Date.now() / 1000)
  } catch {
    return false
  }
}

export async function isAdminRequest(): Promise<boolean> {
  const store = await cookies()
  return isValidSessionToken(store.get(ADMIN_SESSION_COOKIE)?.value)
}

export function sessionCookieOptions(maxAge = SESSION_TTL_SECONDS) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    path: '/',
    maxAge,
  }
}

/** Reject cross-site state-changing requests (defence in depth on top of SameSite=strict). */
export function isSameOriginRequest(req: NextRequest): boolean {
  const origin = req.headers.get('origin')
  if (!origin) return req.method === 'GET' || req.method === 'HEAD'
  try {
    const host = req.headers.get('x-forwarded-host') || req.headers.get('host')
    return new URL(origin).host === host
  } catch {
    return false
  }
}

const NO_STORE = { 'Cache-Control': 'no-store, max-age=0' }

/**
 * Guard for privileged API routes. Returns a response to send back when the
 * request is NOT authorized, or null when it may proceed.
 */
export async function requireAdmin(req: NextRequest): Promise<NextResponse | null> {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      { error: 'Admin authentication is not configured on the server.' },
      { status: 503, headers: NO_STORE }
    )
  }
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403, headers: NO_STORE })
  }
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE })
  }
  return null
}

// ── Best-effort login throttling (per server instance) ──
const attempts = new Map<string, { count: number; resetAt: number }>()
const MAX_ATTEMPTS = 5
const WINDOW_MS = 15 * 60 * 1000

export function clientKey(req: NextRequest): string {
  return (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown'
}

export function isLoginThrottled(key: string): boolean {
  const entry = attempts.get(key)
  if (!entry) return false
  if (entry.resetAt < Date.now()) {
    attempts.delete(key)
    return false
  }
  return entry.count >= MAX_ATTEMPTS
}

export function recordFailedLogin(key: string): void {
  const now = Date.now()
  const entry = attempts.get(key)
  if (!entry || entry.resetAt < now) attempts.set(key, { count: 1, resetAt: now + WINDOW_MS })
  else entry.count += 1
  if (attempts.size > 5000) attempts.clear()
}

export function clearFailedLogins(key: string): void {
  attempts.delete(key)
}
