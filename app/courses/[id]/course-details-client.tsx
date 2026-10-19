'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { courses } from '@/lib/courses-data'
import {
  BookOpen,
  Clock,
  Users,
  Globe,
  PenTool,
  Code2,
  Compass,
  Server,
  Cpu,
  Smartphone,
  Video,
  CheckCircle2,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Info,
  Phone,
  MessageSquare,
  ShieldCheck,
  Award,
  Laptop,
  Check,
  Send,
  X,
  Flame,
  ArrowRight,
  FileText,
  Play,
  Terminal,
  Calendar,
  Layers
} from 'lucide-react'
import Link from 'next/link'

// Map icon string names to Lucide icons
const iconMap: { [key: string]: any } = {
  BookOpen,
  Clock,
  Users,
  Globe,
  PenTool,
  Code2,
  Compass,
  Server,
  Cpu,
  Smartphone,
  Video
}

export default function CourseDetailsClient({ courseId }: { courseId: string }) {
  const course = courses.find((c) => c.id === courseId)

  const [expandedSyllabus, setExpandedSyllabus] = useState<number | null>(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [videoModalOpen, setVideoModalOpen] = useState(false)

  if (!course) {
    return (
      <main className="min-h-screen bg-background text-foreground flex flex-col">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center pt-32 pb-24 px-4 text-center">
          <div className="w-20 h-20 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center mb-6">
            <Info className="w-10 h-10 text-destructive" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">Course Not Found</h1>
          <p className="text-muted-foreground mb-8 max-w-md text-sm sm:text-base">
            We couldn't find the requested IT program. It might have been updated, renamed, or temporarily relocated.
          </p>
          <Link href="/courses">
            <span className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-400/25 transition-all cursor-pointer">
              <ArrowLeft className="w-4 h-4" />
              Back to Courses Catalog
            </span>
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const IconComponent = iconMap[course.iconName] || BookOpen

  const handleToggleSyllabus = (index: number) => {
    setExpandedSyllabus(expandedSyllabus === index ? null : index)
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const payload = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        service: `Course: ${course.title}`,
        message:
          formData.message.trim() ||
          `Admission & Syllabus Inquiry for ${course.title} (Batch: Upcoming Monday)`,
      }

      const res = await fetch('/api/contact-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()
      if (!res.ok) {
        console.error('Error submitting inquiry:', data.error)
      }
    } catch (err) {
      console.error('Network error submitting inquiry:', err)
    } finally {
      setIsSubmitting(false)
      setFormSubmitted(true)
      setTimeout(() => {
        setFormSubmitted(false)
        setIsModalOpen(false)
        setFormData({ name: '', phone: '', email: '', message: '' })
      }, 2500)
    }
  }

  const whatsappMessage = encodeURIComponent(
    `Hello DevForDevs Academy! I would like to enquire about enrolling in the "${course.title}" program. Please share syllabus details and upcoming batch timings.`
  )
  const whatsappUrl = `https://wa.me/918512889586?text=${whatsappMessage}`

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col overflow-x-hidden selection:bg-amber-400/20 selection:text-amber-400">
      <Navbar />

      {/* ========================================================================= */}
      {/* SPLIT-SCREEN SPLIT HERO: Visual/Video on Left, Syllabus/Enrollment on Right */}
      {/* ========================================================================= */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-border/60 bg-background">
        {/* Ambient Luxury Lighting */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-amber-500/15 via-yellow-400/10 to-amber-600/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-20 right-[5%] w-72 h-72 bg-amber-400/10 rounded-full blur-[120px] pointer-events-none" />

        {/* Futuristic Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Top Breadcrumb bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-card/70 backdrop-blur-md border border-border/80 text-muted-foreground hover:text-amber-400 hover:border-amber-400/30 transition-all cursor-pointer group shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Courses Catalog</span>
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-400 text-xs font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span>Admissions Open • 1-on-1 Mentorship</span>
            </div>
          </div>

          {/* Split-Screen 2-Column Grid */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">

            {/* ------------------------------------------------------------- */}
            {/* LEFT HALF: Video / Visual Showcase Frame & Core Program Value  */}
            {/* ------------------------------------------------------------- */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-extrabold uppercase tracking-wider">
                  <Flame className="w-3.5 h-3.5" />
                  {course.category} Track
                </span>
                <span className="px-3 py-1 rounded-lg bg-card/80 backdrop-blur-md border border-border text-foreground/80 text-xs font-semibold">
                  {course.level}
                </span>
                <span className="px-3 py-1 rounded-lg bg-card/80 backdrop-blur-md border border-border text-foreground/80 text-xs font-semibold">
                  Ghaziabad & Online
                </span>
              </div>

              {/* Course Title with Titanium / Gold Gradient */}
              <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight leading-[1.12]">
                {course.title.split(':')[0]}
                {course.title.includes(':') && (
                  <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent font-extrabold">
                    {course.title.split(':')[1]}
                  </span>
                )}
              </h1>

              {/* Short Description */}
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-normal">
                {course.description}
              </p>

              {/* ----------------------------------------------------------------- */}
              {/* VISUAL / VIDEO PLAYER PREVIEW FRAME                               */}
              {/* ----------------------------------------------------------------- */}
              <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-amber-400/60 via-yellow-400/30 to-amber-600/20 shadow-2xl shadow-amber-500/10 overflow-hidden group">
                <div className="rounded-[22px] bg-[#0c0d12]/95 backdrop-blur-xl p-5 sm:p-6 border border-white/5 space-y-4 relative">
                  
                  {/* Console Header Bar */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-red-500/80" />
                      <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                      <span className="text-xs font-mono text-zinc-400 ml-2">course-curriculum-preview.sh</span>
                    </div>
                    <span className="text-[10px] font-mono text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20 flex items-center gap-1">
                      <Terminal className="w-3 h-3" />
                      Live Project Lab
                    </span>
                  </div>

                  {/* Visual Preview / Roadmap or Code Simulation */}
                  {course.roadmapImage ? (
                    <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-video bg-black/50 group/img">
                      <Image
                        src={course.roadmapImage}
                        alt={`${course.title} Roadmap Visual`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                        quality={80}
                        className="object-cover group-hover/img:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                        <span className="text-xs font-mono font-bold text-amber-400">
                          Interactive Visual Roadmap & Architecture
                        </span>
                      </div>
                    </div>
                  ) : (
                    /* Interactive Tech Stack Terminal Display */
                    <div className="p-4 rounded-xl bg-black/70 border border-white/10 font-mono text-xs space-y-2">
                      <div className="text-zinc-400 flex items-center justify-between">
                        <span># Practical Tech Stack & Live Deployments</span>
                        <span className="text-emerald-400">● 100% Active</span>
                      </div>
                      <div className="text-amber-400 font-bold">
                        $ npx create-production-app --stack={course.category.toLowerCase()}
                      </div>
                      <div className="text-zinc-300">
                        {`> Initializing ${course.duration} curriculum with live 1-on-1 mentor guidance...`}
                      </div>
                      <div className="text-emerald-400 flex items-center gap-1.5 pt-1">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Ready to build 4+ enterprise SaaS applications</span>
                      </div>
                    </div>
                  )}

                  {/* Video Demo Action Button Inside Visual Frame */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="px-4 py-2 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-400 hover:bg-amber-400 hover:text-slate-950 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Request Free Live Demo Video Tour</span>
                    </button>

                    <span className="text-xs text-zinc-400 flex items-center gap-1 font-semibold">
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      <span>{course.students}</span>
                    </span>
                  </div>

                  {/* 4 Feature Micro Badges */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/10 text-center">
                    <div className="p-2 rounded-lg bg-white/5 text-[11px] font-semibold text-zinc-300">
                      <Clock className="w-3.5 h-3.5 text-amber-400 mx-auto mb-1" />
                      {course.duration}
                    </div>
                    <div className="p-2 rounded-lg bg-white/5 text-[11px] font-semibold text-zinc-300">
                      <Laptop className="w-3.5 h-3.5 text-amber-400 mx-auto mb-1" />
                      100% Practical
                    </div>
                    <div className="p-2 rounded-lg bg-white/5 text-[11px] font-semibold text-zinc-300">
                      <Users className="w-3.5 h-3.5 text-amber-400 mx-auto mb-1" />
                      1-on-1 Mentorship
                    </div>
                    <div className="p-2 rounded-lg bg-white/5 text-[11px] font-semibold text-zinc-300">
                      <Award className="w-3.5 h-3.5 text-amber-400 mx-auto mb-1" />
                      ISO Certified
                    </div>
                  </div>

                </div>
              </div>

            </motion.div>

            {/* ------------------------------------------------------------- */}
            {/* RIGHT HALF: Syllabus & Fast Enrollment Action Deck             */}
            {/* ------------------------------------------------------------- */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5 space-y-6 lg:sticky lg:top-28"
            >
              {/* Luxury Fast Admission & Syllabus Card */}
              <div className="p-6 sm:p-7 rounded-3xl bg-card/85 backdrop-blur-2xl border border-amber-400/30 shadow-2xl shadow-amber-500/10 space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-36 h-36 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

                {/* Card Top Title & Status */}
                <div className="flex items-center justify-between pb-3 border-b border-border/60">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 block">
                      Immediate Enrollment
                    </span>
                    <h2 className="text-xl font-black text-foreground">
                      Batch Starts: Upcoming Monday
                    </h2>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full shrink-0">
                    Active Cohort
                  </span>
                </div>

                {/* Fast Action Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 font-black rounded-xl hover:shadow-xl hover:shadow-amber-400/25 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm shadow-md"
                  >
                    <Sparkles className="w-4 h-4 fill-slate-950" />
                    <span>Reserve Seat / Inquire Now</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-card border border-border/80 hover:border-emerald-500/40 text-foreground text-xs font-bold flex items-center justify-center gap-2 hover:text-emerald-400 transition-all cursor-pointer shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-500" />
                    <span>Chat on WhatsApp (Instant Reply)</span>
                  </a>

                  <a
                    href="tel:+918512889586"
                    className="w-full py-2 rounded-xl text-muted-foreground hover:text-foreground text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span>Call Counselor: +91-8512889586</span>
                  </a>
                </div>

                {/* --------------------------------------------------------- */}
                {/* UPFRONT SYLLABUS ACCORDION PREVIEW                        */}
                {/* --------------------------------------------------------- */}
                <div className="pt-2 border-t border-border/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-amber-400" />
                      Curriculum Syllabus ({course.syllabus.length} Sprints)
                    </span>
                    <span className="text-[11px] text-amber-400 font-semibold">
                      Click to Expand
                    </span>
                  </div>

                  <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                    {course.syllabus.map((week, index) => {
                      const isExpanded = expandedSyllabus === index
                      return (
                        <div
                          key={index}
                          className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                            isExpanded
                              ? 'bg-background/80 border-amber-400/40 shadow-md'
                              : 'bg-background/40 border-border/70 hover:border-amber-400/25'
                          }`}
                        >
                          <button
                            onClick={() => handleToggleSyllabus(index)}
                            className="w-full flex items-center justify-between p-3.5 text-left focus:outline-none cursor-pointer group"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-6 h-6 rounded-md bg-amber-400/10 border border-amber-400/25 text-amber-400 font-black text-[10px] flex items-center justify-center shrink-0">
                                0{index + 1}
                              </span>
                              <div>
                                <span className="text-[9px] font-extrabold uppercase tracking-wider text-amber-400 block">
                                  {week.week}
                                </span>
                                <h4 className="text-xs font-bold text-foreground group-hover:text-amber-400 transition-colors">
                                  {week.title}
                                </h4>
                              </div>
                            </div>

                            <span className="w-6 h-6 rounded-md bg-card border border-border/60 flex items-center justify-center shrink-0">
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5 text-amber-400" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5 text-muted-foreground group-hover:text-amber-400" />
                              )}
                            </span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                <div className="p-3.5 pt-0 border-t border-border/50 bg-background/50">
                                  <ul className="space-y-2 mt-2">
                                    {week.topics.map((topic, i) => (
                                      <li key={i} className="flex items-start gap-2 text-xs text-foreground/80 leading-relaxed">
                                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                                        <span>{topic}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Batch Highlights Checklist */}
                <div className="pt-2 border-t border-border/60 space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span>Batch Cap:</span>
                    <strong className="text-amber-400">Max 8 Students (Personal Attention)</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Format:</span>
                    <strong className="text-foreground">Offline (Ghaziabad) & Live Online</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Installments:</span>
                    <strong className="text-emerald-400">No-Cost EMI Options Available</strong>
                  </div>
                </div>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECONDARY DEEP DIVE SECTION: Outcomes, Program Stack & Academy Benefits    */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-background to-card/30">
        <div className="max-w-7xl mx-auto space-y-16">

          {/* 1. What You Will Achieve (Grid of 4 Outcomes) */}
          <div className="space-y-6">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
                Tangible Outcomes
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-foreground tracking-tight">
                What You Will Achieve &amp; Build
              </h2>
              <p className="text-sm text-muted-foreground">
                Graduate with production-ready abilities, not just theoretical certificates.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {course.whatYouWillLearn.map((item, index) => (
                <div
                  key={index}
                  className="p-5 rounded-2xl bg-card/60 backdrop-blur-md border border-border/80 hover:border-amber-400/40 hover:shadow-lg transition-all space-y-3 group"
                >
                  <div className="w-8 h-8 rounded-xl bg-amber-400/10 border border-amber-400/25 flex items-center justify-center text-amber-400 group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                    <Check className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-semibold text-foreground/90 leading-snug">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Program Overview & Tools Stack (2 Columns) */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Program Overview */}
            <div className="lg:col-span-7 p-7 sm:p-8 rounded-3xl bg-card/50 backdrop-blur-xl border border-border/80 shadow-lg space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-400/10 border border-amber-400/25 flex items-center justify-center text-amber-400">
                  <FileText className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">Curriculum Details</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">Program Overview</h3>
                </div>
              </div>

              <div className="w-12 h-1 bg-amber-400 rounded-full" />

              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base font-normal">
                {course.longDescription}
              </p>
            </div>

            {/* Tools Stack & Prerequisites */}
            <div className="lg:col-span-5 p-7 sm:p-8 rounded-3xl bg-card/50 backdrop-blur-xl border border-border/80 shadow-lg space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-bold text-foreground text-sm">
                  <Cpu className="w-4 h-4 text-amber-400" />
                  <span>Program Tech Stack &amp; Tools</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {course.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 rounded-lg bg-background border border-border/80 text-xs font-bold text-foreground/80 hover:border-amber-400/40 transition-colors shadow-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="h-px bg-border/60" />

              <div className="space-y-3">
                <div className="flex items-center gap-2 font-bold text-foreground text-sm">
                  <Info className="w-4 h-4 text-amber-400" />
                  <span>Prerequisites</span>
                </div>
                <ul className="space-y-2">
                  {course.prerequisites.map((prereq, index) => (
                    <li key={index} className="text-xs text-muted-foreground flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                      <span>{prereq}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

          {/* 3. DevForDevs Academy Edge */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-card/80 via-card/50 to-amber-500/5 backdrop-blur-xl border border-amber-400/25 shadow-2xl space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
                Academy Standards
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-foreground">
                Hands-On Mentorship. Zero Passive Watching.
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-background/50 border border-border/70 space-y-1.5">
                <div className="text-amber-400 font-bold text-sm flex items-center gap-2">
                  <Code2 className="w-4 h-4" />
                  Daily 1-on-1 Reviews
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Push code to GitHub daily and get detailed pull-request feedback directly from senior developers.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-background/50 border border-border/70 space-y-1.5">
                <div className="text-amber-400 font-bold text-sm flex items-center gap-2">
                  <Laptop className="w-4 h-4" />
                  Screen-Share Debugging
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Stuck on a bug? Jump on a live Discord/Google Meet screen-share with instructors instantly.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-background/50 border border-border/70 space-y-1.5">
                <div className="text-amber-400 font-bold text-sm flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  100% Placement &amp; Referrals
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Resume polishing, mock technical interviews, and referrals to companies across Delhi NCR &amp; remote.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-background/50 border border-border/70 space-y-1.5">
                <div className="text-amber-400 font-bold text-sm flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  Verified Certification
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Industry-recognized certificate backed by our active software development company.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* BOTTOM CONVERSION BANNER                                                  */}
      {/* ========================================================================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border/60 bg-gradient-to-b from-background to-card/40">
        <div className="max-w-5xl mx-auto p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-amber-400/10 via-yellow-400/5 to-amber-500/10 border border-amber-400/25 shadow-2xl text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Book A Free Demo Class</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
            Still Not Sure? Attend a Free 30-Minute Live Demo First.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Experience our 1-on-1 teaching style, inspect production code repositories, and consult with our senior instructors with no obligations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-3.5 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 font-bold rounded-xl hover:shadow-xl hover:shadow-amber-400/25 transition-all cursor-pointer text-sm shadow-md"
            >
              Book Free Demo Session
            </button>
            <a
              href="tel:+918512889586"
              className="px-6 py-3.5 rounded-xl bg-card border border-border/80 hover:border-amber-400/30 text-foreground font-semibold flex items-center gap-2 text-sm transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call Us: +91-8512889586</span>
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* INTERACTIVE ADMISSION INQUIRY MODAL                                       */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-card border border-amber-400/30 shadow-2xl relative overflow-hidden"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-background/80 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {formSubmitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-black text-foreground">Inquiry Received!</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Our lead counselor will contact you shortly with syllabus PDF &amp; batch timings.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                      Admission &amp; Syllabus Inquiry
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-foreground mt-0.5">
                      {course.title.split(':')[0]}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Fill out your details to receive full syllabus PDF, fee schedule, and demo slot.
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="block text-xs font-semibold text-foreground/80 mb-1">Your Full Name</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-background border border-border/80 focus:border-amber-400 focus:outline-none text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground/80 mb-1">WhatsApp / Phone Number</label>
                      <input
                        required
                        type="tel"
                        placeholder="e.g. +91 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-background border border-border/80 focus:border-amber-400 focus:outline-none text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground/80 mb-1">Email Address</label>
                      <input
                        required
                        type="email"
                        placeholder="e.g. rahul@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-background border border-border/80 focus:border-amber-400 focus:outline-none text-sm text-foreground"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground/80 mb-1">Questions / Preferred Batch Timing</label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Evening batch preferred, want to learn Next.js..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl bg-background border border-border/80 focus:border-amber-400 focus:outline-none text-sm text-foreground resize-none"
                      />
                    </div>
                  </div>

                  <button
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 font-bold rounded-xl hover:shadow-xl hover:shadow-amber-400/25 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm shadow-md disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Submitting...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 fill-slate-950" />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  )
}
