import Link from 'next/link'
import { AlertTriangle } from 'lucide-react'
import { VerificationShell } from './verification-shell'

/**
 * Shown when certificate records cannot be reached (database not configured or
 * temporarily down). Deliberately neither "verified" nor "invalid".
 */
export function VerificationUnavailable({ retryHref }: { retryHref: string }) {
  return (
    <VerificationShell>
      <section
        role="alert"
        className="max-w-xl mx-auto rounded-2xl border border-slate-200 bg-white shadow-sm p-6 sm:p-8 text-center"
      >
        <span className="mx-auto grid place-items-center w-14 h-14 rounded-full bg-slate-100 text-slate-700">
          <AlertTriangle className="w-7 h-7" aria-hidden="true" />
        </span>
        <h1 className="text-xl font-semibold text-slate-900 mt-4">Verification temporarily unavailable</h1>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          We couldn&apos;t reach DevforDevs&apos; certificate records right now. This is not a verification
          result — please try again shortly.
        </p>
        <Link
          href={retryHref}
          className="inline-flex mt-6 items-center justify-center rounded-xl bg-[#0e1a2b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1b2a40]"
        >
          Try again
        </Link>
      </section>
    </VerificationShell>
  )
}
