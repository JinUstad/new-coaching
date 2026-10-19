'use client'

import dynamic from 'next/dynamic'

const FloatingContact = dynamic(
  () => import('@/components/floating-contact').then((mod) => mod.FloatingContact),
  { ssr: false }
)

const PromoModal = dynamic(
  () => import('@/components/promo-modal').then((mod) => mod.PromoModal),
  { ssr: false }
)

export function ClientWidgets() {
  return (
    <>
      <PromoModal />
      <FloatingContact />
    </>
  )
}
