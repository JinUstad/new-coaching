/**
 * Seeds the DRAFT internship certificate for Abdul Ahad.
 *
 *   node scripts/seed_internship_certificate.js
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in .env.local and the
 * migration supabase/migrations/20261118_internship_certificates.sql applied.
 *
 * The certificate is created as a draft WITHOUT manager remarks. An authorized
 * administrator must add the approved remarks in /dashboard-admin → Internship
 * Certificates, preview it, and then issue it. Idempotent: re-running is a no-op.
 */
const { createClient } = require('@supabase/supabase-js')
const { randomBytes, randomInt } = require('crypto')
require('dotenv').config({ path: '.env.local' })

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
if (!url || !serviceKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local')
  process.exit(1)
}
const db = createClient(url, serviceKey, { auth: { persistSession: false } })

const CROCKFORD = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
function verificationId() {
  const bytes = randomBytes(20)
  let out = ''
  for (let i = 0; i < 20; i++) {
    out += CROCKFORD[bytes[i] & 31]
    if (i % 5 === 4 && i < 19) out += '-'
  }
  return out
}

const CERTIFICATE = {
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
  manager_remarks: null, // set by an authorized administrator before issuing
  status: 'draft',
}

async function main() {
  const { data: existing, error: lookupError } = await db
    .from('internship_certificates')
    .select('id, employee_id, verification_id, status')
    .eq('candidate_email', CERTIFICATE.candidate_email)
    .eq('certificate_type', CERTIFICATE.certificate_type)
    .neq('status', 'revoked')
    .maybeSingle()
  if (lookupError) throw lookupError
  if (existing) {
    console.log('Certificate already exists:', existing)
    return
  }

  for (let attempt = 0; attempt < 8; attempt++) {
    const row = {
      ...CERTIFICATE,
      verification_id: verificationId(),
      employee_id: `DFD-INT-2025-${randomInt(1000, 10000)}`,
      certificate_number: `DFD-CERT-${new Date().getFullYear()}-${randomInt(100000, 1000000)}`,
    }
    const { data, error } = await db.from('internship_certificates').insert([row]).select('*').single()
    if (!error) {
      console.log('Draft certificate created:')
      console.log({
        employee_id: data.employee_id,
        certificate_number: data.certificate_number,
        verification_id: data.verification_id,
        status: data.status,
      })
      console.log('Next: add manager remarks and issue it from /dashboard-admin → Internship Certificates.')
      return
    }
    if (error.code !== '23505') throw error
  }
  throw new Error('Could not allocate unique identifiers')
}

main().catch((err) => {
  console.error('Seeding failed:', err.message || err)
  process.exit(1)
})
