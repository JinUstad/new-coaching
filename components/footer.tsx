'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Mail, ArrowUp, Phone, ShieldCheck } from 'lucide-react'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const footerLinks = {
    Services: [
      { name: 'Website Development', href: '/services' },
      { name: 'Full Stack Development', href: '/services' },
      { name: 'Mobile Apps', href: '/services' },
      { name: 'UI/UX Design', href: '/services' },
    ],
    Agencies: [
      { name: 'Agency Partnership', href: '/agency-partner' },
      { name: 'White-Label Web Dev', href: '/agency-partner#services' },
      { name: 'Engagement Models', href: '/agency-partner#engagement-models' },
      { name: 'How It Works (5-Steps)', href: '/agency-partner#how-it-works' },
    ],
    Resources: [
      { name: 'Blog', href: '/blog' },
      { name: 'Portfolio', href: '/portfolio' },
      { name: 'Case Studies', href: '/case-studies' },
      { name: 'Courses', href: '/courses' },
    ],
  }

  return (
    <footer className="bg-white dark:bg-[#080f1e] border-t border-slate-200 dark:border-blue-900/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          <div className="grid md:grid-cols-5 gap-10 mb-12">
            {/* Logo & Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="md:col-span-2"
            >
              <Link href="/" className="inline-flex items-center gap-3 mb-4 group">
                <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 via-sky-500 to-blue-400 p-[1.5px] shadow-md shadow-blue-500/20 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full rounded-[10px] bg-white dark:bg-[#080f1e] flex items-center justify-center p-1">
                    <Image
                      src="/favicon-icon.png"
                      alt="DevforDevs Logo"
                      width={28}
                      height={28}
                      className="object-contain"
                    />
                  </div>
                </div>
                <span className="text-2xl font-black bg-gradient-to-r from-blue-600 via-sky-600 to-blue-500 dark:from-blue-400 dark:via-sky-400 dark:to-white bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
                  DevforDevs
                </span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                High-performance full-stack web and app engineering for direct businesses and
                trusted white-label offshore development partner for digital &amp; marketing agencies worldwide.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                <span>100% White-Label &bull; NDA Friendly</span>
              </div>
            </motion.div>

            {/* Services Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-2">
                {footerLinks.Services.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href}>
                      <span className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">
                        {item.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Agency Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-1.5">
                <span>For Agencies</span>
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              </h4>
              <ul className="space-y-2">
                {footerLinks.Agencies.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href}>
                      <span className="text-muted-foreground hover:text-secondary transition-colors text-sm cursor-pointer">
                        {item.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Resources Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2">
                {footerLinks.Resources.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href}>
                      <span className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">
                        {item.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Contact Bar */}
          <div className="py-6 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="tel:+918512889586"
                className="hover:text-primary transition-colors flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-primary" />
                <span>+91 8512889586</span>
              </a>
              <a
                href="mailto:devfordevs001@gmail.com"
                className="hover:text-primary transition-colors flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5 text-primary" />
                <span>devfordevs001@gmail.com</span>
              </a>
            </div>
            <div>
              <span>India-based engineering team collaborating globally across USA, UK, UAE &amp; Europe</span>
            </div>
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="h-px bg-border mb-8 origin-left"
          />

          {/* Bottom Section */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-muted-foreground text-sm"
            >
              &copy; 2026 DevforDevs. All Rights Reserved.
            </motion.p>

            {/* Back to Top Button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg bg-background border border-border hover:border-primary hover:bg-primary/10 transition-colors group"
              title="Back to top"
            >
              <ArrowUp className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
