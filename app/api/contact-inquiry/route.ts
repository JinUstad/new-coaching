import { NextRequest, NextResponse } from 'next/server'
import {
  createContactInquiry,
  getContactInquiries,
  updateContactInquiryStatus,
  deleteContactInquiry,
} from '@/lib/inquiry-service'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const name = body.name?.trim() || ''
    const email = body.email?.trim() || ''
    const phone = body.phone?.trim() || null
    // Support service, course, or source
    const service =
      body.service?.trim() ||
      body.course?.trim() ||
      body.source?.trim() ||
      'General Inquiry'
    const message =
      body.message?.trim() ||
      `Course admission & syllabus inquiry for ${service}`

    if (!name || !email) {
      return NextResponse.json(
        { error: 'Please provide at least a name and email address.' },
        { status: 400 }
      )
    }

    const result = await createContactInquiry({
      name,
      email,
      phone,
      service,
      message,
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
    const inquiries = await getContactInquiries()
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

    const result = await updateContactInquiryStatus(id, status, adminNotes)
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

    const result = await deleteContactInquiry(id)
    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 })
  }
}
