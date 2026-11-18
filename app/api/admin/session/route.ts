import { NextRequest, NextResponse } from 'next/server'
import {
  ADMIN_SESSION_COOKIE,
  clearFailedLogins,
  clientKey,
  createSessionToken,
  isAdminAuthConfigured,
  isAdminRequest,
  isLoginThrottled,
  isSameOriginRequest,
  recordFailedLogin,
  sessionCookieOptions,
  verifyAdminPassword,
} from '@/lib/admin-auth'

export const dynamic = 'force-dynamic'

const NO_STORE = { 'Cache-Control': 'no-store, max-age=0' }

export async function GET() {
  return NextResponse.json(
    { configured: isAdminAuthConfigured(), authenticated: await isAdminRequest() },
    { headers: NO_STORE }
  )
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json({ error: 'Admin authentication is not configured.' }, { status: 503, headers: NO_STORE })
  }
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403, headers: NO_STORE })
  }
  const key = clientKey(req)
  if (isLoginThrottled(key)) {
    return NextResponse.json(
      { error: 'Too many failed attempts. Try again in 15 minutes.' },
      { status: 429, headers: NO_STORE }
    )
  }

  let password = ''
  try {
    const body = await req.json()
    password = typeof body?.password === 'string' ? body.password : ''
  } catch {
    // fall through with empty password
  }

  if (!verifyAdminPassword(password)) {
    recordFailedLogin(key)
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401, headers: NO_STORE })
  }

  clearFailedLogins(key)
  const res = NextResponse.json({ authenticated: true }, { headers: NO_STORE })
  res.cookies.set(ADMIN_SESSION_COOKIE, createSessionToken(), sessionCookieOptions())
  return res
}

export async function DELETE(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403, headers: NO_STORE })
  }
  const res = NextResponse.json({ authenticated: false }, { headers: NO_STORE })
  res.cookies.set(ADMIN_SESSION_COOKIE, '', sessionCookieOptions(0))
  return res
}
