import 'server-only'
import { randomBytes, randomInt } from 'crypto'
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabase'
import {
  CertificateInput,
  InternshipCertificate,
  computeDurationMonths,
  isValidIsoDate,
  normalizeVerificationId,
  todayIsoDate,
} from './shared'
import { HARDCODED_CERTIFICATES, findHardcodedById, findHardcodedByVerificationId } from './registry'

const TABLE = 'internship_certificates'
const UNIQUE_VIOLATION = '23505'
const CROCKFORD = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'

/** 100 bits of CSPRNG entropy, Crockford base32, grouped XXXXX-XXXXX-XXXXX-XXXXX. */
export function generateVerificationId(): string {
  const bytes = randomBytes(20)
  let out = ''
  for (let i = 0; i < 20; i++) {
    out += CROCKFORD[bytes[i] & 31]
    if (i % 5 === 4 && i < 19) out += '-'
  }
  return out
}

function uniqueVerificationId(): string {
  let id = generateVerificationId()
  while (findHardcodedByVerificationId(id)) id = generateVerificationId()
  return id
}

export function generateEmployeeId(startDate: string): string {
  const year = /^\d{4}/.test(startDate) ? startDate.slice(0, 4) : todayIsoDate().slice(0, 4)
  return `DFD-INT-${year}-${randomInt(1000, 10000)}`
}

export function generateCertificateNumber(): string {
  return `DFD-CERT-${todayIsoDate().slice(0, 4)}-${randomInt(100000, 1000000)}`
}

function db() {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    // The table has no anon policies; without the service key nothing works.
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is not configured')
  }
  return getSupabaseAdmin()
}

export type ServiceResult<T> = { ok: true; data: T } | { ok: false; error: string; status: number }

const fail = (error: string, status = 500): { ok: false; error: string; status: number } => ({
  ok: false,
  error,
  status,
})

/** Certificates need the service-role key (the table has no public policies). */
export function isCertificateStoreConfigured(): boolean {
  return isSupabaseConfigured() && Boolean((process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim())
}

const notConfigured = () =>
  fail(
    'Certificate database is not configured. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY.',
    503
  )

const hardcodedReadOnly = () =>
  fail('This certificate is hardcoded in lib/certificates/registry.ts — edit it there.', 409)

// ── Admin operations ──────────────────────────────────────────────

export async function listCertificates(): Promise<ServiceResult<InternshipCertificate[]>> {
  const hardcoded = HARDCODED_CERTIFICATES.map((c) => ({ ...c, hardcoded: true }))
  if (!isCertificateStoreConfigured()) return { ok: true, data: hardcoded }
  const { data, error } = await db().from(TABLE).select('*').order('created_at', { ascending: false })
  if (error) return fail('Failed to load certificates.')
  const stored = ((data || []) as InternshipCertificate[]).filter((c) => !findHardcodedById(c.id))
  return { ok: true, data: [...hardcoded, ...stored] }
}

export async function getCertificateById(id: string): Promise<ServiceResult<InternshipCertificate>> {
  const hardcoded = findHardcodedById(id)
  if (hardcoded) return { ok: true, data: { ...hardcoded, hardcoded: true } }
  if (!isCertificateStoreConfigured()) return notConfigured()
  if (!/^[0-9a-f-]{36}$/i.test(id)) return fail('Certificate not found.', 404)
  const { data, error } = await db().from(TABLE).select('*').eq('id', id).maybeSingle()
  if (error) return fail('Failed to load certificate.')
  if (!data) return fail('Certificate not found.', 404)
  return { ok: true, data: data as InternshipCertificate }
}

export async function createCertificate(
  input: CertificateInput
): Promise<ServiceResult<InternshipCertificate>> {
  if (!isCertificateStoreConfigured()) return notConfigured()
  // Retry on the (very unlikely) chance that a generated identifier collides.
  for (let attempt = 0; attempt < 8; attempt++) {
    const row = {
      ...input,
      manager_remarks: input.manager_remarks || null,
      duration_months: computeDurationMonths(input.internship_start_date, input.internship_end_date),
      verification_id: uniqueVerificationId(),
      employee_id: generateEmployeeId(input.internship_start_date),
      certificate_number: generateCertificateNumber(),
      status: 'draft',
    }
    const { data, error } = await db().from(TABLE).insert([row]).select('*').single()
    if (!error) return { ok: true, data: data as InternshipCertificate }
    if (error.code !== UNIQUE_VIOLATION) return fail('Failed to create certificate.')
  }
  return fail('Could not allocate unique identifiers. Please retry.')
}

export async function updateDraftCertificate(
  id: string,
  input: CertificateInput
): Promise<ServiceResult<InternshipCertificate>> {
  if (findHardcodedById(id)) return hardcodedReadOnly()
  if (!isCertificateStoreConfigured()) return notConfigured()
  const current = await getCertificateById(id)
  if (!current.ok) return current
  if (current.data.status !== 'draft') {
    return fail('Only draft certificates can be edited. Revoke and re-create to correct an issued certificate.', 409)
  }
  const { data, error } = await db()
    .from(TABLE)
    .update({
      ...input,
      manager_remarks: input.manager_remarks || null,
      duration_months: computeDurationMonths(input.internship_start_date, input.internship_end_date),
    })
    .eq('id', id)
    .eq('status', 'draft')
    .select('*')
    .maybeSingle()
  if (error) return fail('Failed to update certificate.')
  if (!data) return fail('Certificate is no longer a draft.', 409)
  return { ok: true, data: data as InternshipCertificate }
}

/** Regenerate the employee ID of a draft (e.g. if the start year changed). */
export async function regenerateEmployeeId(id: string): Promise<ServiceResult<InternshipCertificate>> {
  if (findHardcodedById(id)) return hardcodedReadOnly()
  if (!isCertificateStoreConfigured()) return notConfigured()
  const current = await getCertificateById(id)
  if (!current.ok) return current
  if (current.data.status !== 'draft') return fail('Identifiers are locked after issuing.', 409)
  for (let attempt = 0; attempt < 8; attempt++) {
    const { data, error } = await db()
      .from(TABLE)
      .update({ employee_id: generateEmployeeId(current.data.internship_start_date) })
      .eq('id', id)
      .eq('status', 'draft')
      .select('*')
      .maybeSingle()
    if (!error && data) return { ok: true, data: data as InternshipCertificate }
    if (!error && !data) return fail('Certificate is no longer a draft.', 409)
    if (error && error.code !== UNIQUE_VIOLATION) return fail('Failed to regenerate employee ID.')
  }
  return fail('Could not allocate a unique employee ID. Please retry.')
}

export async function issueCertificate(
  id: string,
  issueDate?: string
): Promise<ServiceResult<InternshipCertificate>> {
  if (findHardcodedById(id)) return hardcodedReadOnly()
  if (!isCertificateStoreConfigured()) return notConfigured()
  const current = await getCertificateById(id)
  if (!current.ok) return current
  if (current.data.status !== 'draft') return fail('Only draft certificates can be issued.', 409)
  if (!current.data.manager_remarks?.trim()) {
    return fail("Add the manager's remarks before issuing this certificate.", 422)
  }
  const date = issueDate && isValidIsoDate(issueDate) ? issueDate : todayIsoDate()
  if (date < current.data.internship_end_date) {
    return fail('Issue date cannot be before the internship end date.', 422)
  }
  const { data, error } = await db()
    .from(TABLE)
    .update({ status: 'issued', issue_date: date, issued_at: new Date().toISOString() })
    .eq('id', id)
    .eq('status', 'draft')
    .select('*')
    .maybeSingle()
  if (error) return fail('Failed to issue certificate.')
  if (!data) return fail('Certificate is no longer a draft.', 409)
  return { ok: true, data: data as InternshipCertificate }
}

export async function revokeCertificate(
  id: string,
  reason: string
): Promise<ServiceResult<InternshipCertificate>> {
  if (findHardcodedById(id)) return hardcodedReadOnly()
  if (!isCertificateStoreConfigured()) return notConfigured()
  const cleanReason = (reason || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 500)
  if (cleanReason.length < 3) return fail('A revocation reason is required.', 422)
  const { data, error } = await db()
    .from(TABLE)
    .update({ status: 'revoked', revoked_at: new Date().toISOString(), revocation_reason: cleanReason })
    .eq('id', id)
    .eq('status', 'issued')
    .select('*')
    .maybeSingle()
  if (error) return fail('Failed to revoke certificate.')
  if (!data) return fail('Only issued certificates can be revoked.', 409)
  return { ok: true, data: data as InternshipCertificate }
}

export async function deleteDraftCertificate(id: string): Promise<ServiceResult<null>> {
  if (findHardcodedById(id)) return hardcodedReadOnly()
  if (!isCertificateStoreConfigured()) return notConfigured()
  if (!/^[0-9a-f-]{36}$/i.test(id)) return fail('Certificate not found.', 404)
  const { data, error } = await db().from(TABLE).delete().eq('id', id).eq('status', 'draft').select('id')
  if (error) return fail('Failed to delete certificate.')
  if (!data || data.length === 0) return fail('Only draft certificates can be deleted.', 409)
  return { ok: true, data: null }
}

// ── Public, read-only verification ───────────────────────────────

export type PublicVerification =
  | { state: 'invalid' }
  | { state: 'unavailable' }
  | {
      state: 'revoked'
      verification_id: string
      certificate_number: string
      certificate_type: string
      organization: string
      revoked_at: string | null
    }
  | {
      state: 'verified'
      verification_id: string
      certificate_number: string
      employee_id: string
      candidate_name: string
      candidate_email: string
      candidate_phone: string
      organization: string
      certificate_type: string
      internship_domain: string
      internship_start_date: string
      internship_end_date: string
      duration_months: number
      manager_name: string
      manager_designation: string
      manager_phone: string
      manager_remarks: string | null
      issue_date: string
      status: 'issued'
    }

/**
 * Look up a certificate for public verification. Drafts are never exposed and
 * revoked certificates expose no personal data. Checks the hardcoded registry
 * first, then Supabase if configured. A database outage returns `unavailable`,
 * never a valid or invalid verdict.
 */
export async function getPublicVerification(rawId: string): Promise<PublicVerification> {
  const verificationId = normalizeVerificationId(rawId)
  if (!verificationId) return { state: 'invalid' }

  // 1) Hardcoded registry — works with no database at all.
  const hardcoded = findHardcodedByVerificationId(verificationId)
  if (hardcoded) return toPublicVerification(hardcoded)

  // 2) Optional Supabase store. Without it the registry is authoritative.
  if (!isCertificateStoreConfigured()) return { state: 'invalid' }

  const { data, error } = await db()
    .from(TABLE)
    .select(
      'verification_id, certificate_number, employee_id, candidate_name, candidate_email, candidate_phone, organization, certificate_type, internship_domain, internship_start_date, internship_end_date, duration_months, manager_name, manager_designation, manager_phone, manager_remarks, issue_date, status, revoked_at'
    )
    .eq('verification_id', verificationId)
    .in('status', ['issued', 'revoked'])
    .maybeSingle()

  if (error) return { state: 'unavailable' }
  if (!data) return { state: 'invalid' }
  return toPublicVerification(data as InternshipCertificate)
}

/** Map a full record to the public view. Drafts are never exposed. */
function toPublicVerification(data: InternshipCertificate): PublicVerification {
  if (data.status === 'revoked') {
    return {
      state: 'revoked',
      verification_id: data.verification_id,
      certificate_number: data.certificate_number,
      certificate_type: data.certificate_type,
      organization: data.organization,
      revoked_at: data.revoked_at,
    }
  }

  if (data.status !== 'issued' || !data.issue_date) return { state: 'invalid' }

  return {
    state: 'verified',
    verification_id: data.verification_id,
    certificate_number: data.certificate_number,
    employee_id: data.employee_id,
    candidate_name: data.candidate_name,
    candidate_email: data.candidate_email,
    candidate_phone: data.candidate_phone,
    organization: data.organization,
    certificate_type: data.certificate_type,
    internship_domain: data.internship_domain,
    internship_start_date: data.internship_start_date,
    internship_end_date: data.internship_end_date,
    duration_months: data.duration_months,
    manager_name: data.manager_name,
    manager_designation: data.manager_designation,
    manager_phone: data.manager_phone,
    manager_remarks: data.manager_remarks,
    issue_date: data.issue_date,
    status: 'issued',
  }
}
