// Isomorphic helpers for internship certificates (safe for client + server).

export type CertificateStatus = 'draft' | 'issued' | 'revoked'

export interface InternshipCertificate {
  id: string
  verification_id: string
  employee_id: string
  certificate_number: string
  candidate_name: string
  candidate_email: string
  candidate_phone: string
  organization: string
  certificate_type: string
  internship_domain: string // role / track, e.g. "Full Stack Developer"
  internship_start_date: string // YYYY-MM-DD
  internship_end_date: string // YYYY-MM-DD
  duration_months: number
  manager_name: string
  manager_designation: string
  manager_phone: string
  manager_remarks: string | null
  issue_date: string | null // YYYY-MM-DD
  status: CertificateStatus
  issued_at: string | null
  revoked_at: string | null
  revocation_reason: string | null
  created_at: string
  updated_at: string
  /** True for read-only certificates defined in lib/certificates/registry.ts. */
  hardcoded?: boolean
}

/** Editable fields an administrator can set on a draft certificate. */
export interface CertificateInput {
  candidate_name: string
  candidate_email: string
  candidate_phone: string
  organization: string
  certificate_type: string
  internship_domain: string
  internship_start_date: string
  internship_end_date: string
  manager_name: string
  manager_designation: string
  manager_phone: string
  manager_remarks: string
}

/** Organization defaults used to pre-fill the admin form. */
export const CERTIFICATE_DEFAULTS = {
  organization: 'DevforDevs',
  certificate_type: 'Internship Completion Certificate',
  internship_domain: 'Full Stack Developer',
  manager_name: 'Gul Mohammad',
  manager_designation: 'HR & Manager',
  manager_phone: '8512889586',
} as const

export const REMARKS_MAX_LENGTH = 400

/** Canonical production origin used inside QR codes. Never localhost. */
export const CANONICAL_VERIFICATION_ORIGIN = 'https://devfordevs.in'
export const VERIFICATION_PATH = '/internship-verifications'

/** Crockford base32 (no I, L, O, U) grouped as XXXXX-XXXXX-XXXXX-XXXXX (100 bits). */
export const VERIFICATION_ID_PATTERN = /^[0-9A-HJKMNP-TV-Z]{5}(-[0-9A-HJKMNP-TV-Z]{5}){3}$/

export function normalizeVerificationId(raw: string): string | null {
  if (typeof raw !== 'string' || raw.length > 64) return null
  const id = raw.trim().toUpperCase()
  return VERIFICATION_ID_PATTERN.test(id) ? id : null
}

export function buildVerificationUrl(verificationId: string): string {
  return `${CANONICAL_VERIFICATION_ORIGIN}${VERIFICATION_PATH}/${verificationId}`
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

/** Parse a YYYY-MM-DD date without timezone drift. */
function parseIsoDate(value: string): { y: number; m: number; d: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || '')
  if (!match) return null
  const y = Number(match[1])
  const m = Number(match[2])
  const d = Number(match[3])
  if (m < 1 || m > 12 || d < 1 || d > 31) return null
  const probe = new Date(Date.UTC(y, m - 1, d))
  if (probe.getUTCMonth() !== m - 1 || probe.getUTCDate() !== d) return null
  return { y, m, d }
}

export function isValidIsoDate(value: string): boolean {
  return parseIsoDate(value) !== null
}

export function formatMonthYear(value: string): string {
  const p = parseIsoDate(value)
  return p ? `${MONTHS[p.m - 1]} ${p.y}` : ''
}

export function formatLongDate(value: string | null): string {
  if (!value) return ''
  const p = parseIsoDate(value)
  return p ? `${p.d} ${MONTHS[p.m - 1]} ${p.y}` : ''
}

export function formatInternshipPeriod(start: string, end: string): string {
  return `${formatMonthYear(start)} – ${formatMonthYear(end)}`
}

export function formatDuration(months: number): string {
  return `${months} ${months === 1 ? 'Month' : 'Months'}`
}

/** Inclusive calendar-month span, e.g. 2025-12-01 → 2026-05-31 = 6 months. */
export function computeDurationMonths(start: string, end: string): number {
  const s = parseIsoDate(start)
  const e = parseIsoDate(end)
  if (!s || !e) return 0
  return (e.y - s.y) * 12 + (e.m - s.m) + 1
}

export function todayIsoDate(): string {
  // Issue dates follow Indian Standard Time (organization's locale).
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^\+?[0-9][0-9\s-]{6,18}[0-9]$/

function cleanText(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  // Strip control characters and collapse surrounding whitespace.
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max)
}

function cleanMultiline(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/\r\n/g, '\n')
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ')
    .trim()
}

export type ValidationResult =
  | { ok: true; value: CertificateInput }
  | { ok: false; errors: Record<string, string> }

/** Validate + sanitize admin input. Used on the server (authoritative) and client (UX). */
export function validateCertificateInput(raw: Record<string, unknown>): ValidationResult {
  const value: CertificateInput = {
    candidate_name: cleanText(raw.candidate_name, 120),
    candidate_email: cleanText(raw.candidate_email, 200).toLowerCase(),
    candidate_phone: cleanText(raw.candidate_phone, 24),
    organization: cleanText(raw.organization, 120),
    certificate_type: cleanText(raw.certificate_type, 120),
    internship_domain: cleanText(raw.internship_domain, 80),
    internship_start_date: cleanText(raw.internship_start_date, 10),
    internship_end_date: cleanText(raw.internship_end_date, 10),
    manager_name: cleanText(raw.manager_name, 120),
    manager_designation: cleanText(raw.manager_designation, 120),
    manager_phone: cleanText(raw.manager_phone, 24),
    manager_remarks: cleanMultiline(raw.manager_remarks, REMARKS_MAX_LENGTH + 1),
  }

  const errors: Record<string, string> = {}
  if (value.candidate_name.length < 2) errors.candidate_name = 'Candidate name is required.'
  if (!EMAIL_PATTERN.test(value.candidate_email)) errors.candidate_email = 'Enter a valid email address.'
  if (!PHONE_PATTERN.test(value.candidate_phone)) errors.candidate_phone = 'Enter a valid phone number.'
  if (value.organization.length < 2) errors.organization = 'Organization is required.'
  if (value.certificate_type.length < 3) errors.certificate_type = 'Certificate type is required.'
  if (value.internship_domain.length < 2) errors.internship_domain = 'Internship domain is required.'
  if (!isValidIsoDate(value.internship_start_date)) errors.internship_start_date = 'Enter a valid start date.'
  if (!isValidIsoDate(value.internship_end_date)) errors.internship_end_date = 'Enter a valid end date.'
  if (
    !errors.internship_start_date &&
    !errors.internship_end_date &&
    value.internship_end_date < value.internship_start_date
  ) {
    errors.internship_end_date = 'End date must be on or after the start date.'
  }
  if (!errors.internship_end_date && !errors.internship_start_date) {
    const months = computeDurationMonths(value.internship_start_date, value.internship_end_date)
    if (months < 1 || months > 60) errors.internship_end_date = 'Internship must last 1–60 months.'
  }
  if (value.manager_name.length < 2) errors.manager_name = 'Manager name is required.'
  if (value.manager_designation.length < 2) errors.manager_designation = 'Designation is required.'
  if (!PHONE_PATTERN.test(value.manager_phone)) errors.manager_phone = 'Enter a valid phone number.'
  if (value.manager_remarks.length > REMARKS_MAX_LENGTH) {
    errors.manager_remarks = `Remarks must be ${REMARKS_MAX_LENGTH} characters or fewer.`
  }

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value }
}

const VERIFICATION_HOSTS = new Set(['devfordevs.in', 'www.devfordevs.in'])

/**
 * Extract a verification ID from scanned QR text. Accepts only a bare ID or a
 * DevforDevs verification URL (plus `extraHosts`, e.g. the current host for
 * local testing). Anything else returns null — scanned content is never
 * followed as an arbitrary link.
 */
export function extractVerificationId(text: string, extraHosts: string[] = []): string | null {
  const raw = (text || '').trim()
  if (!raw || raw.length > 512) return null
  const direct = normalizeVerificationId(raw)
  if (direct) return direct
  try {
    const url = new URL(raw)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
    const host = url.host.toLowerCase()
    if (!VERIFICATION_HOSTS.has(host) && !extraHosts.map((h) => h.toLowerCase()).includes(host)) return null
    const match = /^\/internship-verifications\/([^/]+)\/?$/.exec(url.pathname)
    return match ? normalizeVerificationId(decodeURIComponent(match[1])) : null
  } catch {
    return null
  }
}
