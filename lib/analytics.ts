'use client'

/**
 * Universal Analytics & Conversion Tracking Helper for DevForDevs.
 * Safely dispatches events to Google Analytics (GA4) via window.gtag
 * without throwing runtime errors if GA4 is not yet initialized or in development mode.
 */

export type AnalyticsEvent =
  | 'agency_partner_click'
  | 'start_project_click'
  | 'whatsapp_click'
  | 'contact_form_submit'
  | 'agency_form_submit'
  | 'email_click'
  | 'portfolio_view'
  | 'schedule_call_click'
  | 'services_view'
  | 'cta_click'

interface EventParams {
  category?: string
  label?: string
  value?: number
  service?: string
  source?: string
  [key: string]: any
}

declare global {
  interface Window {
    dataLayer?: any[]
    gtag?: (...args: any[]) => void
  }
}

export function trackEvent(eventName: AnalyticsEvent, params: EventParams = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        ...params,
        timestamp: new Date().toISOString(),
      })
    } else {
      // In development / local testing or before GA loads, log to console in debug mode
      if (process.env.NODE_ENV === 'development') {
        console.debug(`[Analytics Event] ${eventName}:`, params)
      }
    }
  } catch (err) {
    console.warn('[Analytics] Failed to track event:', err)
  }
}
