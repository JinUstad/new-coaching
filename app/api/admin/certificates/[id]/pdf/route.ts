import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin-auth'
import { getCertificateById } from '@/lib/certificates/service'
import { renderCertificatePdf } from '@/lib/certificates/certificate-pdf'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

type Ctx = { params: Promise<{ id: string }> }

export async function GET(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin(req)
  if (denied) return denied
  try {
    const { id } = await params
    const result = await getCertificateById(id)
    if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status })

    const certificate = result.data
    const pdf = await renderCertificatePdf(certificate)
    const download = req.nextUrl.searchParams.get('download') === '1'
    const safeName = certificate.candidate_name.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'Intern'
    const suffix = certificate.status === 'issued' ? '' : `-${certificate.status.toUpperCase()}`
    const filename = `DevforDevs-Internship-Certificate-${safeName}-${certificate.certificate_number}${suffix}.pdf`

    return new NextResponse(new Uint8Array(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename="${filename}"`,
        'Cache-Control': 'private, no-store, max-age=0',
        'X-Content-Type-Options': 'nosniff',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Failed to render certificate.' }, { status: 500 })
  }
}
