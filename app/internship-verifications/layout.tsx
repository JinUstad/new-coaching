import type { Metadata } from 'next'
import type { ReactNode } from 'react'

// Verification records contain personal information: keep every page under
// this segment out of search engines and caches.
export const metadata: Metadata = {
  title: 'Internship Certificate Verification',
  description: 'Verify the authenticity of an internship certificate issued by DevforDevs.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  alternates: {},
  referrer: 'no-referrer',
}

export default function VerificationLayout({ children }: { children: ReactNode }) {
  return children
}
