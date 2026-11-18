import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { BadgeCheck, CalendarDays, Mail, Phone, ShieldCheck, ShieldX, UserRound } from 'lucide-react'
import { VerificationShell } from '@/components/certificates/verification-shell'
import { VerificationUnavailable } from '@/components/certificates/verification-unavailable'
import { getPublicVerification } from '@/lib/certificates/service'
import {
  VERIFICATION_PATH,
  formatDuration,
  formatInternshipPeriod,
  formatLongDate,
} from '@/lib/certificates/shared'

export const dynamic = 'force-dynamic'
export const revalidate = 0

type Props = { params: Promise<{ verificationId: string }> }

function Field({ label, children, mono = false }: { label: string; children: ReactNode; mono?: boolean }) {
  return (
    <div className="py-3 sm:py-3.5 border-b border-slate-100 last:border-b-0 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-4">
      <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</dt>
      <dd className={`mt-1 sm:mt-0 text-[15px] text-slate-900 break-words ${mono ? 'font-mono text-sm tracking-wide' : ''}`}>
        {children}
      </dd>
    </div>
  )
}

function Card({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl shadow-sm" aria-labelledby={title.replace(/\W+/g, '-')}>
      <h2
        id={title.replace(/\W+/g, '-')}
        className="flex items-center gap-2 px-5 sm:px-7 py-4 border-b border-slate-200 text-sm font-semibold uppercase tracking-[0.12em] text-[#0e1a2b]"
      >
        <span className="text-[#b0862f]" aria-hidden="true">{icon}</span>
        {title}
      </h2>
      <div className="px-5 sm:px-7 py-2">{children}</div>
    </section>
  )
}

export default async function VerificationPage({ params }: Props) {
  const { verificationId } = await params
  // Outages / missing configuration return "unavailable" — never shown as verified or invalid.
  const record = await getPublicVerification(verificationId)

  if (record.state === 'unavailable') {
    return <VerificationUnavailable retryHref={`${VERIFICATION_PATH}/${encodeURIComponent(verificationId)}`} />
  }
  if (record.state === 'invalid') notFound()

  const checkedAt = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date())

  if (record.state === 'revoked') {
    return (
      <VerificationShell>
        <div className="space-y-6">
          <section role="status" className="rounded-2xl border border-red-200 bg-red-50 p-5 sm:p-7 flex flex-col sm:flex-row gap-4 sm:items-center">
            <span className="grid place-items-center w-14 h-14 rounded-full bg-red-600 text-white shrink-0">
              <ShieldX className="w-7 h-7" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-700">Verification Status</p>
              <h1 className="text-2xl font-semibold text-red-900 mt-1">Certificate Revoked — Not Valid</h1>
              <p className="text-sm text-red-800 mt-1">
                This certificate was revoked by {record.organization} and must not be accepted as proof of internship
                completion.
              </p>
            </div>
          </section>
          <Card title="Certificate Record" icon={<BadgeCheck className="w-4 h-4" />}>
            <dl>
              <Field label="Certificate Status">
                <span className="inline-flex items-center rounded-full bg-red-100 text-red-800 px-2.5 py-0.5 text-xs font-semibold">
                  Revoked
                </span>
              </Field>
              <Field label="Certificate ID" mono>{record.certificate_number}</Field>
              <Field label="Verification ID" mono>{record.verification_id}</Field>
              <Field label="Certificate Type">{record.certificate_type}</Field>
              {record.revoked_at && (
                <Field label="Revoked On">{formatLongDate(record.revoked_at.slice(0, 10))}</Field>
              )}
            </dl>
          </Card>
          <p className="text-xs text-slate-500 text-center">Checked against official DevforDevs records on {checkedAt} IST.</p>
        </div>
      </VerificationShell>
    )
  }

  const c = record
  return (
    <VerificationShell>
      <div className="space-y-6">
        {/* Verified banner */}
        <section
          role="status"
          className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 sm:p-7 flex flex-col sm:flex-row gap-4 sm:items-center"
        >
          <span className="grid place-items-center w-14 h-14 rounded-full bg-emerald-600 text-white shadow-md shadow-emerald-600/25 shrink-0">
            <ShieldCheck className="w-7 h-7" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Verification Status</p>
            <h1 className="text-2xl font-semibold text-emerald-900 mt-1 flex items-center gap-2">
              Verified
              <BadgeCheck className="w-6 h-6 text-emerald-600" aria-hidden="true" />
            </h1>
            <p className="text-sm text-emerald-900/80 mt-1">
              This is an authentic {c.certificate_type.toLowerCase()} issued by {c.organization}.
            </p>
          </div>
          <div className="sm:ml-auto sm:text-right">
            <p className="text-[11px] uppercase tracking-wider text-slate-500">Verification ID</p>
            <p className="font-mono text-sm text-slate-900 break-all">{c.verification_id}</p>
          </div>
        </section>

        <Card title="Certificate Verification Details" icon={<BadgeCheck className="w-4 h-4" />}>
          <dl>
            <Field label="Verification Status">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" /> Verified
              </span>
            </Field>
            <Field label="Certificate ID" mono>{c.certificate_number}</Field>
            <Field label="Employee ID" mono>{c.employee_id}</Field>
            <Field label="Candidate Name">
              <span className="font-semibold text-[#0e1a2b]">{c.candidate_name}</span>
            </Field>
            <Field label="Email">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-slate-400" aria-hidden="true" />
                {c.candidate_email}
              </span>
            </Field>
            <Field label="Contact">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-slate-400" aria-hidden="true" />
                {c.candidate_phone}
              </span>
            </Field>
            <Field label="Organization">{c.organization}</Field>
            <Field label="Certificate Type">{c.certificate_type}</Field>
            <Field label="Internship Domain">{c.internship_domain}</Field>
            <Field label="Internship Duration">{formatInternshipPeriod(c.internship_start_date, c.internship_end_date)}</Field>
            <Field label="Total Duration">{formatDuration(c.duration_months)}</Field>
            <Field label="Certificate Issue Date">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4 text-slate-400" aria-hidden="true" />
                {formatLongDate(c.issue_date)}
              </span>
            </Field>
            <Field label="Verification ID" mono>{c.verification_id}</Field>
            <Field label="Certificate Status">
              <span className="inline-flex items-center rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-xs font-semibold">
                Issued · Valid
              </span>
            </Field>
          </dl>
        </Card>

        <Card title="Authorized HR / Manager Information" icon={<UserRound className="w-4 h-4" />}>
          <dl>
            <Field label="Name">{c.manager_name}</Field>
            <Field label="Designation">{c.manager_designation}</Field>
            <Field label="Contact">{c.manager_phone}</Field>
          </dl>
        </Card>

        <Card title="Manager's Remarks" icon={<BadgeCheck className="w-4 h-4" />}>
          {c.manager_remarks ? (
            <blockquote className="py-4 border-l-2 border-[#b0862f] pl-4 my-2 font-serif italic text-[16px] leading-relaxed text-slate-800 whitespace-pre-line">
              {c.manager_remarks}
            </blockquote>
          ) : (
            <p className="py-4 text-sm text-slate-500">No remarks were recorded for this certificate.</p>
          )}
        </Card>

        <p className="text-xs text-slate-500 text-center leading-relaxed">
          Checked against official DevforDevs records on {checkedAt} IST.
          <br className="hidden sm:block" /> If the details above differ from the certificate presented to you, the
          certificate should not be relied upon.
        </p>
      </div>
    </VerificationShell>
  )
}
