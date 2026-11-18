'use client'

import { AlertTriangle } from 'lucide-react'

// Shown when the records service is unreachable. Deliberately never shows
// a verified state: an outage must not be mistaken for a valid certificate.
export default function VerificationError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen bg-[#f6f5f1] text-slate-900 grid place-items-center px-4">
      <section role="alert" className="max-w-md w-full rounded-2xl border border-slate-200 bg-white shadow-sm p-6 sm:p-8 text-center">
        <span className="mx-auto grid place-items-center w-14 h-14 rounded-full bg-slate-100 text-slate-700">
          <AlertTriangle className="w-7 h-7" aria-hidden="true" />
        </span>
        <h1 className="text-xl font-semibold mt-4">Verification temporarily unavailable</h1>
        <p className="text-sm text-slate-600 mt-2">
          We couldn&apos;t reach DevforDevs&apos; certificate records right now. This is not a verification result —
          please try again shortly.
        </p>
        <button
          onClick={reset}
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#0e1a2b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1b2a40]"
        >
          Try again
        </button>
      </section>
    </div>
  )
}
