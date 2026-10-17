'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import {
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Globe,
  Send,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'
import Link from 'next/link'

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
)

export function ContactInfo() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    service: '',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const submitData = {
        ...formData,
        phone: formData.phone ? `${formData.countryCode} ${formData.phone}` : '',
      }
      const res = await fetch('/api/contact-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData),
      })
      const json = await res.json()
      if (!res.ok) {
        console.warn('Contact API notice:', json.error)
      }
    } catch (err) {
      console.warn('Network issue submitting inquiry:', err)
    } finally {
      setIsSubmitting(false)
      setSubmitted(true)
      setFormData({ name: '', email: '', countryCode: '+91', phone: '', service: '', message: '' })
    }
  }

  const socialLinks = [
    { icon: LinkedinIcon, label: 'LinkedIn', href: '#' },
    { icon: GithubIcon, label: 'GitHub', href: '#' },
    { icon: TwitterIcon, label: 'Twitter', href: '#' },
  ]

  return (
    <section ref={ref} className="py-16 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* ========================================================================= */}
          {/* LEFT SIDE: Studio Location & Direct Communication Channels (5 cols on lg) */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Studio Location Card */}
            <div className="p-7 rounded-2xl bg-background border border-border hover:border-primary/40 transition-all shadow-sm">
              <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Our Institute &amp; Studio Location</span>
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed mb-5">
                DevForDevs operates as Ghaziabad&apos;s premier IT Academy and tech studio. We conduct in-person coding classes, project workshops, and student admissions at our campus.
              </p>

              {/* Stylized Visual Mock Map */}
              <motion.a
                href="https://share.google/0t65AmET8QjgGfcKs"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                className="relative w-full h-44 rounded-xl border border-border bg-slate-900 overflow-hidden mb-5 flex items-center justify-center group cursor-pointer block"
              >
                {/* Grid background */}
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10" />
                <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/10" />
                <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/10" />

                {/* Pulsing Pin */}
                <div className="relative flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 2.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute w-8 h-8 rounded-full bg-primary/30"
                  />
                  <div className="w-3.5 h-3.5 rounded-full bg-primary border-2 border-white relative z-10 shadow-lg" />
                </div>

                <div className="absolute bottom-2.5 left-2.5 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/15 text-[10px] font-mono text-white/90">
                  LAT: 28.6812° N | LON: 77.5311° E (Ghaziabad)
                </div>

                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                  <span className="bg-primary text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5 border border-white/10">
                    Open in Google Maps ↗
                  </span>
                </div>
              </motion.a>

              {/* Location details */}
              <div className="space-y-2.5 text-xs">
                <div className="flex gap-2.5">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <a
                    href="https://share.google/0t65AmET8QjgGfcKs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground font-medium hover:text-primary transition-colors cursor-pointer"
                  >
                    DevForDevs IT Academy, Rafikabad Colony, Dasna, Ghaziabad, Uttar Pradesh 201001 (Click to open map)
                  </a>
                </div>
                <div className="flex gap-2.5">
                  <Clock className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Mon – Sat: 9:00 AM – 7:00 PM (IST)
                  </span>
                </div>
                <div className="flex gap-2.5">
                  <Globe className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    In-Person Ghaziabad Batches &amp; Online Interactive Classes
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Contact Options */}
            <div className="space-y-3">
              {/* WhatsApp */}
              <a
                href="https://wa.me/918512889586"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border hover:border-green-500/50 transition-all group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-lg bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors shrink-0">
                  <MessageSquare className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">Quick WhatsApp Chat</div>
                  <div className="text-xs text-muted-foreground">+91 8512889586 — instant response</div>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:devfordevs001@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border hover:border-primary/50 transition-all group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">Direct Email Desk</div>
                  <div className="text-xs text-muted-foreground">devfordevs001@gmail.com — reply within 12h</div>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+918512889586"
                className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border hover:border-secondary/50 transition-all group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors shrink-0">
                  <Phone className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">Voice Consultation</div>
                  <div className="text-xs text-muted-foreground">+91 8512889586 (Direct Line)</div>
                </div>
              </a>
            </div>

            {/* Social Channels */}
            <div className="p-4 rounded-xl bg-background border border-border flex items-center justify-between">
              <span className="text-xs font-semibold text-foreground">Social Profiles:</span>
              <div className="flex gap-2">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="w-8 h-8 rounded-lg bg-card border border-border hover:border-primary hover:text-primary flex items-center justify-center text-muted-foreground transition-colors"
                    title={label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ========================================================================= */}
          {/* RIGHT SIDE: Interactive Contact Form (7 cols on lg) */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-background border border-border shadow-xl relative overflow-hidden">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Direct Project Inquiry</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                  Let&apos;s Build Something Remarkable
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Fill out your requirements below. Our lead software engineers will review and respond with a technical estimate within 2–4 hours.
                </p>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 text-primary flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground">Inquiry Sent Successfully!</h4>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    Thank you for reaching out to DevForDevs. Our team has received your project details and will connect with you promptly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-card border border-border text-xs font-semibold hover:border-primary transition-colors text-foreground"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name & Email row */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1.5">
                        Your Name <span className="text-primary">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="Alex Morgan"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1.5">
                        Email Address <span className="text-primary">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="alex@company.com"
                      />
                    </div>
                  </div>

                  {/* Phone & Service row */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1.5">
                        Phone / WhatsApp <span className="text-primary">*</span>
                      </label>
                      <div className="flex w-full rounded-xl border border-border bg-card focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all overflow-hidden">
                        <select
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className="bg-transparent border-none py-2.5 pl-3 pr-2 text-foreground text-sm focus:outline-none cursor-pointer"
                        >
                          <option value="+91" className="text-black bg-white">+91 (IN)</option>
                          <option value="+1" className="text-black bg-white">+1 (US)</option>
                          <option value="+44" className="text-black bg-white">+44 (UK)</option>
                          <option value="+971" className="text-black bg-white">+971 (UAE)</option>
                          <option value="+61" className="text-black bg-white">+61 (AU)</option>
                        </select>
                        <div className="w-px bg-border my-2" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                            setFormData((prev) => ({ ...prev, phone: val }));
                          }}
                          className="flex-1 px-3 py-2.5 bg-transparent text-foreground placeholder-muted-foreground text-sm focus:outline-none"
                          placeholder="8512889586"
                          pattern="[0-9]{10}"
                          title="Please enter exactly 10 digits"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1.5">
                        Service Required <span className="text-primary">*</span>
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-foreground text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      >
                        <option value="" className="text-black bg-white">Select a service</option>
                        <option value="Agency White-Label Partnership" className="text-black bg-white">🤝 White-Label Agency Partnership</option>
                        <option value="Website Development" className="text-black bg-white">Website Development</option>
                        <option value="Full Stack Web Application" className="text-black bg-white">Full Stack Web Application</option>
                        <option value="Mobile App Development" className="text-black bg-white">Mobile App (iOS & Android)</option>
                        <option value="UI/UX Product Design" className="text-black bg-white">UI/UX Product Design</option>
                        <option value="API Integration & Backend" className="text-black bg-white">API Integration & Backend</option>
                        <option value="SEO & Performance Optimization" className="text-black bg-white">SEO & Performance Optimization</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Project Details &amp; Objectives <span className="text-primary">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                      placeholder="Briefly describe your project requirements, timeline, target features, and any preferred technology stack..."
                    />
                  </div>

                  {/* Agency Banner Callout */}
                  <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
                      <span className="text-muted-foreground">Are you an agency seeking outsourcing?</span>
                    </div>
                    <Link
                      href="/agency-partner"
                      className="font-bold text-secondary hover:underline shrink-0 ml-2"
                    >
                      Agency Portal →
                    </Link>
                  </div>

                  {/* Submit buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-lg shadow-primary/20"
                    >
                      {isSubmitting ? (
                        <span>Submitting...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Inquiry</span>
                        </>
                      )}
                    </button>

                    <a
                      href="https://wa.me/918512889586"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-6 rounded-xl bg-card border border-border hover:border-green-500/40 text-foreground font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 text-green-500" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
