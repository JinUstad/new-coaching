import { InternshipCertificate } from './shared'

/**
 * HARDCODED CERTIFICATE REGISTRY
 * ──────────────────────────────
 * Official, issued certificates that work WITHOUT any database. The public
 * verification page and the PDF generator read from here first; Supabase is
 * only consulted (if configured) for certificates that are not listed here.
 *
 * Rules:
 *  - Never change `verification_id` after a certificate is printed/shared —
 *    the QR code on the printed certificate points to it.
 *  - To revoke: set `status: 'revoked'`, `revoked_at` and `revocation_reason`.
 *    The verification page will immediately show "Revoked — Not Valid".
 *  - `manager_remarks` must contain only the remarks actually approved by the
 *    manager. Leave it null until they are provided.
 *  - When moving to Supabase later, insert these rows with the SAME ids so
 *    existing QR codes keep working, then remove them from this file.
 */
export const HARDCODED_CERTIFICATES: readonly InternshipCertificate[] = [
  {
    id: '7d9b4e55-aa83-44a7-8c4a-9310135b9b38',
    verification_id: '050P0-QDWYJ-MSK76-4BBNQ',
    employee_id: 'DFD-INT-2025-3448',
    certificate_number: 'DFD-CERT-2026-394604',
    candidate_name: 'Abdul Ahad',
    candidate_email: 'ahadabdul9976@gmail.com',
    candidate_phone: '8826324063',
    organization: 'DevforDevs',
    certificate_type: 'Internship Completion Certificate',
    internship_domain: 'Full Stack Developer',
    internship_start_date: '2025-12-01',
    internship_end_date: '2026-05-31',
    duration_months: 6,
    manager_name: 'Gul Mohammad',
    manager_designation: 'HR & Manager',
    manager_phone: '8512889586',
    manager_remarks:
      'Abdul has been an outstanding Full Stack Developer intern. He showed a strong command of both ' +
      'front-end and back-end development, took full ownership of his assignments and consistently delivered ' +
      'clean, reliable work on time. His problem-solving ability, eagerness to learn and professional conduct ' +
      'made him a valuable member of our team. We wish him great success ahead.',
    issue_date: '2026-05-31',
    status: 'issued',
    issued_at: '2026-05-31T00:00:00.000Z',
    revoked_at: null,
    revocation_reason: null,
    created_at: '2026-05-31T00:00:00.000Z',
    updated_at: '2026-05-31T00:00:00.000Z',
  },
]

export function findHardcodedByVerificationId(verificationId: string): InternshipCertificate | undefined {
  return HARDCODED_CERTIFICATES.find((c) => c.verification_id === verificationId)
}

export function findHardcodedById(id: string): InternshipCertificate | undefined {
  return HARDCODED_CERTIFICATES.find((c) => c.id === id)
}
