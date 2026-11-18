import Link from 'next/link'
import { ShieldAlert } from 'lucide-react'
import { VerificationShell } from '@/components/certificates/verification-shell'
import { VERIFICATION_PATH } from '@/lib/certificates/shared'

export default function CertificateNotFound() {
  return (
    <VerificationShell>
      <section
        role="status"
        className="max-w-xl mx-auto rounded-2xl border border-amber-200 bg-white shadow-sm p-6 sm:p-8 text-center"
      >
        <span className="mx-auto grid place-items-center w-14 h-14 rounded-full bg-amber-100 text-amber-700">
          <ShieldAlert className="w-7 h-7" aria-hidden="true" />
        </span>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">Verification Status</p>
        <h1 className="text-2xl font-semibold text-slate-900 mt-1">Invalid Certificate</h1>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          No valid certificate matches this verification ID in DevforDevs&apos; official records. The ID may be
          mistyped, or the certificate may not be genuine.
        </p>
        <Link
          href={VERIFICATION_PATH}
          className="inline-flex mt-6 items-center justify-center rounded-xl bg-[#0e1a2b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1b2a40]"
        >
          Check another ID
        </Link>
      </section>
    </VerificationShell>
  )
}
