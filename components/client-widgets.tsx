'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'

const FloatingContact = dynamic(
  () => import('@/components/floating-contact').then((mod) => mod.FloatingContact),
  { ssr: false }
)

const PromoModal = dynamic(
  () => import('@/components/promo-modal').then((mod) => mod.PromoModal),
  { ssr: false }
)

// Official / administrative pages where marketing widgets must not appear.
const WIDGET_FREE_PREFIXES = ['/internship-verifications', '/dashboard-admin']

export function ClientWidgets() {
  const pathname = usePathname() || ''
  if (WIDGET_FREE_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return null

  return (
    <>
      <PromoModal />
      <FloatingContact />
    </>
  )
}
