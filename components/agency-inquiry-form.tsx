'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2, MessageSquare, ShieldCheck, Mail, Globe, Building2, User, Phone, Layers } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

const serviceOptions = [
  'Website Development',
  'Next.js & React Frontend',
  'Backend & API Integrations',
  'Full-Stack Web Apps',
  'E-Commerce (Shopify / Custom)',
  'UI/UX Implementation',
  'Website Maintenance & Retainers',
  'Speed & Performance Optimization',
]

const volumeOptions = [
  '1-2 projects (Occasional / Ad-hoc)',
  '3-5 client projects / month',
  'Dedicated Developer (Ongoing)',
  'Full Dev Squad / Team (Multi-skilled)',
]

const contactMethodOptions = [
  'Email',
  'WhatsApp',
  'Google Meet / Video Call',
  'Slack / Shared Channel',
]

export function AgencyInquiryForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    agencyName: '',
    businessEmail: '',
    companyWebsite: '',
    country: '',
    services: [] as string[],
    projectVolume: '3-5 client projects / month',
    projectDetails: '',
    preferredContactMethod: 'Email',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleCheckboxChange = (service: string) => {
    setFormData((prev) => {
      const exists = prev.services.includes(service)
      if (exists) {
        return { ...prev, services: prev.services.filter((s) => s !== service) }
      } else {
        return { ...prev, services: [...prev.services, service] }
      }
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    trackEvent('agency_form_submit', {
      agencyName: formData.agencyName,
      country: formData.country,
      servicesCount: formData.services.length,
      volume: formData.projectVolume,
      preferredContact: formData.preferredContactMethod,
    })

    try {
      const res = await fetch('/api/agency-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const json = await res.json()
      if (!res.ok) {
        console.warn('Agency inquiry API notice:', json.error)
      }
    } catch (err) {
      console.warn('Network issue submitting agency inquiry:', err)
    } finally {
      setIsSubmitting(false)
      setSubmitted(true)
    }
  }

  const handleWhatsAppDirect = () => {
    trackEvent('whatsapp_click', { source: 'agency_form' })
    const msg = encodeURIComponent(
      `Hello DevForDevs team! I am reaching out from ${formData.agencyName || 'our agency'} regarding an offshore / white-label development partnership.`
    )
    window.open(`https://wa.me/918512889586?text=${msg}`, '_blank')
  }

  return (
    <div id="partnership-form" className="w-full bg-card border border-border/90 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold uppercase tracking-wider w-fit mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Strict NDA &amp; Confidential Partnership</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-3">
          Discuss an Agency Partnership
        </h3>
        <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
          Tell us about your agency and current development needs. We typically reply within 2–4 business hours with custom engagement options and our white-label rate card.
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12 px-6 rounded-2xl bg-secondary/10 border border-secondary/30 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-secondary/20 text-secondary flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-foreground mb-2">
              Partnership Inquiry Received!
            </h4>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
              Thank you for reaching out, <strong>{formData.fullName || 'Partner'}</strong>. Our technical director will review your agency details and email you back at <strong>{formData.businessEmail}</strong> shortly.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleWhatsAppDirect}
                className="px-5 py-2.5 bg-secondary text-secondary-foreground rounded-xl font-semibold text-xs flex items-center gap-2 hover:opacity-95 transition-opacity"
              >
                <MessageSquare className="w-4 h-4" />
                Chat on WhatsApp Now
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 bg-background border border-border text-foreground rounded-xl font-semibold text-xs hover:bg-card transition-colors"
              >
                Submit Another Inquiry
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-foreground/90 mb-2">
                  Your Full Name <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-secondary transition-all"
                  />
                </div>
              </div>

              {/* Agency Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-foreground/90 mb-2">
                  Company / Agency Name <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Digital Marketing"
                    value={formData.agencyName}
                    onChange={(e) => setFormData({ ...formData, agencyName: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-secondary transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {/* Business Email */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-foreground/90 mb-2">
                  Business Email <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    placeholder="alex@agency.com"
                    value={formData.businessEmail}
                    onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-secondary transition-all"
                  />
                </div>
              </div>

              {/* Company Website */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-foreground/90 mb-2">
                  Agency Website
                </label>
                <div className="relative">
                  <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="https://youragency.com"
                    value={formData.companyWebsite}
                    onChange={(e) => setFormData({ ...formData, companyWebsite: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-secondary transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {/* Country */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-foreground/90 mb-2">
                  Country / Region <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. USA, UK, UAE, Saudi Arabia, Australia, Germany..."
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-secondary transition-all"
                />
              </div>

              {/* Expected Project Volume */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-foreground/90 mb-2">
                  Expected Project Volume
                </label>
                <select
                  value={formData.projectVolume}
                  onChange={(e) => setFormData({ ...formData, projectVolume: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-secondary transition-all cursor-pointer"
                >
                  {volumeOptions.map((vol) => (
                    <option key={vol} value={vol}>
                      {vol}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Services Required Checkboxes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-foreground/90 mb-3">
                Services You Frequently Outsource:
              </label>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {serviceOptions.map((srv) => {
                  const checked = formData.services.includes(srv)
                  return (
                    <button
                      type="button"
                      key={srv}
                      onClick={() => handleCheckboxChange(srv)}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border text-left text-xs font-medium transition-all ${
                        checked
                          ? 'bg-secondary/15 border-secondary text-foreground'
                          : 'bg-background border-border text-muted-foreground hover:border-secondary/40'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                          checked
                            ? 'bg-secondary border-secondary text-secondary-foreground'
                            : 'border-muted-foreground/50'
                        }`}
                      >
                        {checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <span>{srv}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Project Details */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-foreground/90 mb-2">
                Project Scope / Technical Needs
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about upcoming client projects, required tech stack (Next.js, React, Node, etc.), or any questions regarding our white-label workflow..."
                value={formData.projectDetails}
                onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                className="w-full p-4 bg-background border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-secondary transition-all leading-relaxed resize-y"
              />
            </div>

            {/* Preferred Communication Method */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-foreground/90 mb-2">
                Preferred Communication Method
              </label>
              <div className="flex flex-wrap gap-2">
                {contactMethodOptions.map((method) => {
                  const active = formData.preferredContactMethod === method
                  return (
                    <button
                      type="button"
                      key={method}
                      onClick={() => setFormData({ ...formData, preferredContactMethod: method })}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        active
                          ? 'bg-secondary text-secondary-foreground font-semibold shadow-sm'
                          : 'bg-background border border-border text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {method}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Submit & Quick WhatsApp CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-secondary to-primary text-white rounded-xl font-bold hover:shadow-xl hover:shadow-secondary/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 text-sm"
              >
                {isSubmitting ? (
                  <span>Sending Inquiry...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Discuss Partnership</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleWhatsAppDirect}
                className="w-full sm:w-auto px-6 py-4 bg-background border border-border hover:border-secondary text-foreground rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-secondary" />
                <span>Quick WhatsApp Chat</span>
              </button>
            </div>

            <p className="text-[11px] text-muted-foreground pt-2 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-secondary shrink-0" />
              <span>We strictly sign mutual NDAs before reviewing proprietary client assets or codebase access.</span>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
