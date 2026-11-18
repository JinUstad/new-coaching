import { NextRequest, NextResponse } from 'next/server'
import { getPublicVerification } from '@/lib/certificates/service'

export const dynamic = 'force-dynamic'

const HEADERS = {
  'Cache-Control': 'no-store, max-age=0',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Referrer-Policy': 'no-referrer',
}

type Ctx = { params: Promise<{ verificationId: string }> }

/** Public, read-only verification API. Returns only issued/revoked records. */
export async function GET(_req: NextRequest, { params }: Ctx) {
  try {
    const { verificationId } = await params
    const result = await getPublicVerification(verificationId)
    if (result.state === 'unavailable') {
      return NextResponse.json({ verified: false, status: 'unavailable' }, { status: 503, headers: HEADERS })
    }
    if (result.state === 'invalid') {
      return NextResponse.json({ verified: false, status: 'not_found' }, { status: 404, headers: HEADERS })
    }
    if (result.state === 'revoked') {
      return NextResponse.json({ verified: false, status: 'revoked', certificate: result }, { headers: HEADERS })
    }
    return NextResponse.json({ verified: true, status: 'issued', certificate: result }, { headers: HEADERS })
  } catch {
    return NextResponse.json({ verified: false, status: 'unavailable' }, { status: 503, headers: HEADERS })
  }
}
