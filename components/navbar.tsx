'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, Sun, Moon, ChevronDown } from 'lucide-react'
import { ServicesDropdown } from '@/components/services-dropdown'
import { OUR_SERVICES, FIXES_BY_AREA } from '@/lib/services-data'
import { trackEvent } from '@/lib/analytics'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false)
  
  const pathname = usePathname()
  const isHome = pathname === '/'
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)

    // Init theme
    try {
      const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
      if (savedTheme) {
        setTheme(savedTheme)
        if (savedTheme === 'dark') {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
      } else {
        setTheme('light')
        document.documentElement.classList.remove('dark')
      }
    } catch (e) {}

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close dropdown on route change
  useEffect(() => {
    setIsServicesOpen(false)
    setIsOpen(false)
  }, [pathname])

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(nextTheme)
    try {
      localStorage.setItem('theme', nextTheme)
      if (nextTheme === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    } catch (e) {}
  }

  const handleMouseEnterServices = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current)
    }
    setIsServicesOpen(true)
  }

  const handleMouseLeaveServices = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false)
    }, 150)
  }

  const menuItems = [
    { name: 'Home', href: isHome ? '#home' : '/' },
    { name: 'Services', href: '/services', hasDropdown: true },
    { name: 'Courses', href: '/courses' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Agency Partner', href: '/agency-partner', isPartner: true },
    { name: 'Blog', href: '/blog' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      aria-label="Main Navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/85 backdrop-blur-xl shadow-xl shadow-primary/5 border-b border-border/70'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-20">
          {/* Logo with official emblem */}
          <Link
            href="/"
            title="DevforDevs Homepage"
            className="flex items-center gap-2.5 cursor-pointer shrink-0 group select-none"
          >
            <motion.div
              whileHover={{ scale: 1.08, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent p-[1.5px] shadow-lg shadow-primary/25 flex items-center justify-center overflow-hidden"
            >
              <div className="w-full h-full rounded-[10px] bg-background/95 flex items-center justify-center p-1 overflow-hidden">
                <Image
                  src="/favicon-icon.png"
                  alt="DevforDevs Logo"
                  width={30}
                  height={30}
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
                DevforDevs
              </span>
              <span className="text-[9px] tracking-widest uppercase font-semibold text-muted-foreground -mt-1 hidden sm:block">
                Tech &amp; IT Institute
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {menuItems.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.name}
                    className="py-6 flex items-center gap-1 cursor-pointer group"
                    onMouseEnter={handleMouseEnterServices}
                    onMouseLeave={handleMouseLeaveServices}
                  >
                    <Link href={item.href} title="Explore all software development services">
                      <span
                        className={`text-sm font-medium transition-colors ${
                          pathname.startsWith('/services') ? 'text-primary font-semibold' : 'text-foreground hover:text-primary'
                        }`}
                      >
                        {item.name}
                      </span>
                    </Link>
                    <button
                      onClick={() => setIsServicesOpen(!isServicesOpen)}
                      className="focus:outline-none"
                      aria-expanded={isServicesOpen}
                      aria-label="Toggle Services Dropdown"
                    >
                      <ChevronDown
                        size={14}
                        className={`text-foreground/70 transition-transform duration-200 group-hover:text-primary ${
                          isServicesOpen ? 'rotate-180 text-primary' : 'group-hover:text-primary'
                        }`}
                      />
                    </button>
                  </div>
                )
              }

              if (item.isPartner) {
                const isActive = pathname === '/agency-partner'
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    title="White-Label Development Partner for Agencies"
                    onClick={() => trackEvent('agency_partner_click', { source: 'navbar_desktop' })}
                    className="relative group"
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-secondary text-secondary-foreground shadow-sm ring-1 ring-secondary/50'
                          : 'bg-secondary/10 text-secondary border border-secondary/30 hover:bg-secondary/20 hover:border-secondary/50'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                      Agency Partner
                    </span>
                  </Link>
                )
              }

              const isActive =
                item.href === '/' || item.href.startsWith('#')
                  ? isHome
                  : pathname.startsWith(item.href)

              return (
                <Link key={item.name} href={item.href} title={item.name}>
                  <span
                    className={`transition-colors text-sm font-medium cursor-pointer ${
                      isActive ? 'text-primary font-semibold' : 'text-foreground hover:text-primary'
                    }`}
                  >
                    {item.name}
                  </span>
                </Link>
              )
            })}
          </div>

          {/* Controls - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-border hover:border-primary/50 bg-background text-muted-foreground hover:text-primary transition-all flex items-center justify-center shrink-0 cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* CTA Button */}
            <Link
              href="/contact"
              title="Get in touch with DevforDevs"
              onClick={() => trackEvent('start_project_click', { source: 'navbar_desktop' })}
            >
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-shadow cursor-pointer block text-xs tracking-wide"
              >
                Let&apos;s Work Together
              </motion.div>
            </Link>
          </div>

          {/* Controls - Mobile Row */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-border bg-background text-muted-foreground hover:text-primary transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground p-1 hover:text-primary transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Dropdown Container */}
        <AnimatePresence>
          {isServicesOpen && (
            <div
              className="hidden lg:flex absolute top-[calc(100%-8px)] left-0 right-0 z-50 justify-center px-4"
              onMouseEnter={handleMouseEnterServices}
              onMouseLeave={handleMouseLeaveServices}
            >
              <ServicesDropdown onClose={() => setIsServicesOpen(false)} />
            </div>
          )}
        </AnimatePresence>

        {/* Mobile Menu Drawer */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden pb-6 border-t border-border bg-background/95 backdrop-blur-md max-h-[85vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-3 pt-4">
              {menuItems.map((item) => {
                if (item.hasDropdown) {
                  return (
                    <div key={item.name} className="flex flex-col">
                      <div className="flex items-center justify-between py-2 border-b border-border/40">
                        <Link href="/services" onClick={() => setIsOpen(false)} title="All Services">
                          <span className="text-foreground hover:text-primary transition-colors text-sm font-semibold">
                            Services
                          </span>
                        </Link>
                        <button
                          onClick={() => setMobileServicesExpanded(!mobileServicesExpanded)}
                          className="p-1 text-muted-foreground hover:text-primary"
                          aria-label="Expand Services Submenu"
                        >
                          <ChevronDown
                            size={16}
                            className={`transition-transform ${mobileServicesExpanded ? 'rotate-180 text-primary' : ''}`}
                          />
                        </button>
                      </div>

                      {/* Mobile Services Accordion */}
                      {mobileServicesExpanded && (
                        <div className="pl-3 py-3 flex flex-col gap-3 border-l-2 border-primary/40 my-2 bg-card/60 rounded-r-xl">
                          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                            <span>OUR SERVICES</span>
                            <Link
                              href="/services"
                              onClick={() => setIsOpen(false)}
                              className="text-[11px] text-primary font-semibold hover:underline"
                            >
                              View all →
                            </Link>
                          </div>
                          <div className="grid grid-cols-1 gap-2">
                            {OUR_SERVICES.map((s) => (
                              <Link
                                key={s.id}
                                href={`/services/${s.slug}`}
                                onClick={() => setIsOpen(false)}
                                title={s.title}
                                className="text-xs text-foreground/80 hover:text-primary py-1 font-medium block"
                              >
                                {s.title}
                              </Link>
                            ))}
                          </div>

                          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-muted-foreground pt-3 border-t border-border/40">
                            <span>FIXES BY AREA</span>
                            <Link
                              href="/services"
                              onClick={() => setIsOpen(false)}
                              className="text-[11px] text-primary font-semibold hover:underline"
                            >
                              View all →
                            </Link>
                          </div>
                          <div className="grid grid-cols-1 gap-1.5">
                            {FIXES_BY_AREA.map((f) => (
                              <Link
                                key={f.id}
                                href={`/services/${f.slug}`}
                                onClick={() => setIsOpen(false)}
                                title={f.title}
                                className="text-xs text-foreground/80 hover:text-primary py-0.5 flex items-center gap-2"
                              >
                                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: f.color }} />
                                <span className="truncate">{f.title}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                }

                if (item.isPartner) {
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => {
                        setIsOpen(false)
                        trackEvent('agency_partner_click', { source: 'navbar_mobile' })
                      }}
                      title="White-Label Development Partner for Agencies"
                    >
                      <div className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-secondary/10 border border-secondary/30 text-secondary my-1">
                        <span className="text-sm font-bold flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                          Agency Partner
                        </span>
                        <span className="text-[11px] uppercase tracking-wider font-semibold opacity-80">
                          White-Label
                        </span>
                      </div>
                    </Link>
                  )
                }

                const isActive =
                  item.href === '/' || item.href.startsWith('#')
                    ? isHome
                    : pathname.startsWith(item.href)

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    title={item.name}
                  >
                    <span
                      className={`transition-colors text-sm font-medium block py-2 border-b border-border/30 ${
                        isActive ? 'text-primary font-semibold' : 'text-foreground hover:text-primary'
                      }`}
                    >
                      {item.name}
                    </span>
                  </Link>
                )
              })}
              <Link
                href="/contact"
                title="Contact Us"
                onClick={() => {
                  setIsOpen(false)
                  trackEvent('start_project_click', { source: 'navbar_mobile' })
                }}
              >
                <motion.div
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold text-center cursor-pointer block text-sm mt-3"
                >
                  Let&apos;s Work Together
                </motion.div>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
