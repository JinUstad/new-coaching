import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

/** Light, document-style frame shared by all public verification pages. */
export function VerificationShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f6f5f1] text-slate-900 flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 min-w-0" aria-label="DevforDevs home">
            <Image
              src="/certificates/devfordevs-emblem.png"
              alt=""
              width={38}
              height={38}
              priority
              className="w-[38px] h-[38px] rounded-[9px] shrink-0"
            />
            <span className="flex flex-col leading-tight min-w-0">
              <span className="font-serif font-bold text-lg text-[#0e1a2b]">DevforDevs</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500 truncate">
                Certificate Verification
              </span>
            </span>
          </Link>
          <Link
            href="/"
            className="text-xs font-medium text-slate-600 hover:text-[#0e1a2b] underline-offset-4 hover:underline shrink-0"
          >
            devfordevs.in
          </Link>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">{children}</main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 text-xs text-slate-500 flex flex-col sm:flex-row gap-2 justify-between">
          <span>© {new Date().getFullYear()} DevforDevs. Official certificate verification service.</span>
          <span>
            Questions? <a className="underline underline-offset-2 hover:text-slate-800" href="mailto:devfordevs001@gmail.com">devfordevs001@gmail.com</a>
          </span>
        </div>
      </footer>
    </div>
  )
}
