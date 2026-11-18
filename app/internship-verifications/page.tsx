import { redirect } from 'next/navigation'
import { Search, ShieldCheck } from 'lucide-react'
import { VerificationShell } from '@/components/certificates/verification-shell'
import { CertificateQrScanner } from '@/components/certificates/qr-scanner'
import { VERIFICATION_PATH, normalizeVerificationId } from '@/lib/certificates/shared'

export const dynamic = 'force-dynamic'

type Props = { searchParams: Promise<{ id?: string | string[] }> }

export default async function VerificationLookupPage({ searchParams }: Props) {
  const { id } = await searchParams
  const raw = Array.isArray(id) ? id[0] : id
  const submitted = typeof raw === 'string' && raw.trim().length > 0
  const normalized = submitted ? normalizeVerificationId(raw!) : null
  if (normalized) redirect(`${VERIFICATION_PATH}/${normalized}`)

  return (
    <VerificationShell>
      <section className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="grid place-items-center w-11 h-11 rounded-full bg-[#0e1a2b] text-[#d9c08a] shrink-0">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-semibold text-[#0e1a2b]">Verify an Internship Certificate</h1>
            <p className="text-sm text-slate-600">
              Scan the QR code printed on a DevforDevs certificate to see its official record.
            </p>
          </div>
        </div>

        <CertificateQrScanner />

        <div className="flex items-center gap-3 my-6" aria-hidden="true">
          <span className="h-px flex-1 bg-slate-200" />
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">or enter the ID</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <form method="get" action={VERIFICATION_PATH} className="space-y-3" noValidate>
          <label htmlFor="verification-id" className="block text-sm font-medium text-slate-700">
            Verification ID
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="verification-id"
              name="id"
              required
              autoComplete="off"
              spellCheck={false}
              placeholder="XXXXX-XXXXX-XXXXX-XXXXX"
              defaultValue={submitted ? raw : ''}
              aria-invalid={submitted && !normalized ? true : undefined}
              aria-describedby={submitted && !normalized ? 'verification-id-error' : undefined}
              className="flex-1 min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-sm uppercase tracking-wider text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#b0862f] focus:border-[#b0862f]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b0862f] focus-visible:ring-offset-2"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              Verify
            </button>
          </div>
          {submitted && !normalized && (
            <p id="verification-id-error" role="alert" className="text-sm text-red-700">
              That doesn&apos;t look like a valid verification ID. It has 20 characters in four groups, e.g.
              <span className="font-mono"> 7K3MQ-9X2HT-4R8WZ-PB6N1</span>.
            </p>
          )}
          <p className="text-xs text-slate-500">The verification ID is printed under the QR code on the certificate.</p>
        </form>
      </section>
    </VerificationShell>
  )
}
