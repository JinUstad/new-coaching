import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin-auth'
import {
  deleteDraftCertificate,
  getCertificateById,
  issueCertificate,
  regenerateEmployeeId,
  revokeCertificate,
  updateDraftCertificate,
} from '@/lib/certificates/service'
import { validateCertificateInput } from '@/lib/certificates/shared'

export const dynamic = 'force-dynamic'

const NO_STORE = { 'Cache-Control': 'no-store, max-age=0' }

type Ctx = { params: Promise<{ id: string }> }

function respond<T>(result: { ok: true; data: T } | { ok: false; error: string; status: number }) {
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status, headers: NO_STORE })
  return NextResponse.json({ data: result.data }, { headers: NO_STORE })
}

export async function GET(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin(req)
  if (denied) return denied
  try {
    const { id } = await params
    return respond(await getCertificateById(id))
  } catch {
    return NextResponse.json({ error: 'Certificate service unavailable.' }, { status: 500, headers: NO_STORE })
  }
}

/**
 * PATCH body: { action: 'update', ...fields } | { action: 'issue', issue_date? }
 *           | { action: 'revoke', reason } | { action: 'regenerate_employee_id' }
 */
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin(req)
  if (denied) return denied
  try {
    const { id } = await params
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400, headers: NO_STORE })
    }

    switch (body.action) {
      case 'update': {
        const validation = validateCertificateInput(body)
        if (!validation.ok) {
          return NextResponse.json(
            { error: 'Please fix the highlighted fields.', fields: validation.errors },
            { status: 422, headers: NO_STORE }
          )
        }
        return respond(await updateDraftCertificate(id, validation.value))
      }
      case 'issue':
        return respond(await issueCertificate(id, typeof body.issue_date === 'string' ? body.issue_date : undefined))
      case 'revoke':
        return respond(await revokeCertificate(id, typeof body.reason === 'string' ? body.reason : ''))
      case 'regenerate_employee_id':
        return respond(await regenerateEmployeeId(id))
      default:
        return NextResponse.json({ error: 'Unknown action.' }, { status: 400, headers: NO_STORE })
    }
  } catch {
    return NextResponse.json({ error: 'Certificate service unavailable.' }, { status: 500, headers: NO_STORE })
  }
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin(req)
  if (denied) return denied
  try {
    const { id } = await params
    return respond(await deleteDraftCertificate(id))
  } catch {
    return NextResponse.json({ error: 'Certificate service unavailable.' }, { status: 500, headers: NO_STORE })
  }
}
