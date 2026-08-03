import { NextRequest, NextResponse } from 'next/server'
import {
  createAgencyInquiry,
  getAgencyInquiries,
  updateAgencyInquiryStatus,
  deleteAgencyInquiry,
} from '@/lib/inquiry-service'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      fullName,
      agencyName,
      businessEmail,
      companyWebsite,
      country,
      services,
      projectVolume,
      projectDetails,
      preferredContactMethod,
    } = body

    if (!fullName || !agencyName || !businessEmail || !country) {
      return NextResponse.json(
        { error: 'Please provide full name, agency name, business email, and country.' },
        { status: 400 }
      )
    }

    const result = await createAgencyInquiry({
      fullName,
      agencyName,
      businessEmail,
      companyWebsite,
      country,
      services: services || [],
      projectVolume: projectVolume || '3-5 client projects / month',
      projectDetails,
      preferredContactMethod,
    })

    if (!result.success) {
      return NextResponse.json({ error: result.error || 'Failed to save inquiry' }, { status: 500 })
    }

    return NextResponse.json({ success: true, data: result.data }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const inquiries = await getAgencyInquiries()
    return NextResponse.json({ success: true, data: inquiries })
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json()
    const { id, status, adminNotes } = body

    if (!id || !status) {
      return NextResponse.json({ error: 'Missing id or status' }, { status: 400 })
    }

    const result = await updateAgencyInquiryStatus(id, status, adminNotes)
    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 })
    }

    return NextResponse.json({ success: true, data: result.data })
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Missing inquiry ID' }, { status: 400 })
    }

    const result = await deleteAgencyInquiry(id)
    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 })
  }
}
