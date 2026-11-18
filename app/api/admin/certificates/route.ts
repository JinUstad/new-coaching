import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin-auth'
import { createCertificate, listCertificates } from '@/lib/certificates/service'
import { validateCertificateInput } from '@/lib/certificates/shared'

export const dynamic = 'force-dynamic'

const NO_STORE = { 'Cache-Control': 'no-store, max-age=0' }

export async function GET(req: NextRequest) {
  const denied = await requireAdmin(req)
  if (denied) return denied
  try {
    const result = await listCertificates()
    if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status, headers: NO_STORE })
    return NextResponse.json({ data: result.data }, { headers: NO_STORE })
  } catch {
    return NextResponse.json({ error: 'Certificate service unavailable.' }, { status: 500, headers: NO_STORE })
  }
}

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(req)
  if (denied) return denied
  try {
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400, headers: NO_STORE })
    }
    const validation = validateCertificateInput(body)
    if (!validation.ok) {
      return NextResponse.json(
        { error: 'Please fix the highlighted fields.', fields: validation.errors },
        { status: 422, headers: NO_STORE }
      )
    }
    const result = await createCertificate(validation.value)
    if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status, headers: NO_STORE })
    return NextResponse.json({ data: result.data }, { status: 201, headers: NO_STORE })
  } catch {
    return NextResponse.json({ error: 'Certificate service unavailable.' }, { status: 500, headers: NO_STORE })
  }
}
