import { supabase, supabaseAdmin } from '@/lib/supabase'

export interface AgencyInquiry {
  id: string
  full_name: string
  agency_name: string
  business_email: string
  company_website?: string | null
  country: string
  services: string[]
  project_volume: string
  project_details?: string | null
  preferred_contact_method: string
  status: 'new' | 'contacted' | 'in_progress' | 'closed'
  admin_notes?: string | null
  created_at: string
  updated_at?: string
}

export interface ContactInquiry {
  id: string
  name: string
  email: string
  phone?: string | null
  service: string
  message: string
  status: 'new' | 'contacted' | 'in_progress' | 'closed'
  admin_notes?: string | null
  created_at: string
  updated_at?: string
}

// ----------------------------------------------------
// Agency Inquiries
// ----------------------------------------------------

export async function createAgencyInquiry(data: {
  fullName: string
  agencyName: string
  businessEmail: string
  companyWebsite?: string
  country: string
  services: string[]
  projectVolume: string
  projectDetails?: string
  preferredContactMethod?: string
}): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const payload = {
      full_name: data.fullName,
      agency_name: data.agencyName,
      business_email: data.businessEmail,
      company_website: data.companyWebsite || null,
      country: data.country,
      services: data.services || [],
      project_volume: data.projectVolume || '3-5 client projects / month',
      project_details: data.projectDetails || null,
      preferred_contact_method: data.preferredContactMethod || 'Email',
      status: 'new',
      created_at: new Date().toISOString(),
    }

    const { data: inserted, error } = await supabaseAdmin
      .from('agency_inquiries')
      .insert([payload])
      .select()
      .single()

    if (error) {
      console.error('Supabase agency_inquiries insert error:', error)
      return { success: false, error: error.message }
    }

    return { success: true, data: inserted }
  } catch (err: any) {
    console.error('Failed to create agency inquiry:', err)
    return { success: false, error: err?.message || 'Server error' }
  }
}

export async function getAgencyInquiries(): Promise<AgencyInquiry[]> {
  try {
    const { data, error } = await supabaseAdmin
      .from('agency_inquiries')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.warn('Error fetching agency_inquiries:', error.message)
      return []
    }

    return (data || []).map((row: any) => ({
      ...row,
      services: Array.isArray(row.services)
        ? row.services
        : typeof row.services === 'string'
        ? JSON.parse(row.services || '[]')
        : [],
    }))
  } catch (err) {
    console.warn('Failed to query agency_inquiries:', err)
    return []
  }
}

export async function updateAgencyInquiryStatus(
  id: string,
  status: 'new' | 'contacted' | 'in_progress' | 'closed',
  adminNotes?: string
) {
  try {
    const updatePayload: any = {
      status,
      updated_at: new Date().toISOString(),
    }
    if (adminNotes !== undefined) {
      updatePayload.admin_notes = adminNotes
    }

    const { data, error } = await supabaseAdmin
      .from('agency_inquiries')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return { success: true, data }
  } catch (err: any) {
    return { success: false, error: err?.message || 'Update failed' }
  }
}

export async function deleteAgencyInquiry(id: string) {
  try {
    const { error } = await supabaseAdmin
      .from('agency_inquiries')
      .delete()
      .eq('id', id)

    if (error) throw error
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err?.message || 'Delete failed' }
  }
}

// ----------------------------------------------------
// Contact Inquiries
// ----------------------------------------------------

export async function createContactInquiry(data: {
  name: string
  email: string
  phone?: string
  service: string
  message: string
}): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      service: data.service,
      message: data.message,
      status: 'new',
      created_at: new Date().toISOString(),
    }

    const { data: inserted, error } = await supabaseAdmin
      .from('contact_inquiries')
      .insert([payload])
      .select()
      .single()

    if (error) {
      console.error('Supabase contact_inquiries insert error:', error)
      return { success: false, error: error.message }
    }

    return { success: true, data: inserted }
  } catch (err: any) {
    console.error('Failed to create contact inquiry:', err)
    return { success: false, error: err?.message || 'Server error' }
  }
}

export async function getContactInquiries(): Promise<ContactInquiry[]> {
  try {
    const { data, error } = await supabaseAdmin
      .from('contact_inquiries')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.warn('Error fetching contact_inquiries:', error.message)
      return []
    }

    return data || []
  } catch (err) {
    console.warn('Failed to query contact_inquiries:', err)
    return []
  }
}

export async function updateContactInquiryStatus(
  id: string,
  status: 'new' | 'contacted' | 'in_progress' | 'closed',
  adminNotes?: string
) {
  try {
    const updatePayload: any = {
      status,
      updated_at: new Date().toISOString(),
    }
    if (adminNotes !== undefined) {
      updatePayload.admin_notes = adminNotes
    }

    const { data, error } = await supabaseAdmin
      .from('contact_inquiries')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return { success: true, data }
  } catch (err: any) {
    return { success: false, error: err?.message || 'Update failed' }
  }
}

export async function deleteContactInquiry(id: string) {
  try {
    const { error } = await supabaseAdmin
      .from('contact_inquiries')
      .delete()
      .eq('id', id)

    if (error) throw error
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err?.message || 'Delete failed' }
  }
}
