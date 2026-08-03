'use client'

import { useState } from 'react'
import { Sparkles, Code2, Layout, Cpu, Globe, Layers, ArrowUpRight } from 'lucide-react'

interface BlogFeaturedImageProps {
  src?: string | null
  alt: string
  title: string
  category?: string
  priority?: boolean
  className?: string
  aspectRatio?: 'hero' | 'card'
}

const CATEGORY_THEMES: Record<string, { gradient: string; glow: string; icon: any; tagColor: string }> = {
  'UI/UX': {
    gradient: 'from-pink-900/40 via-purple-900/30 to-indigo-950/80',
    glow: 'from-pink-500/20 to-purple-600/20',
    icon: Layout,
    tagColor: 'text-pink-400 bg-pink-500/10 border-pink-500/30',
  },
  'Design': {
    gradient: 'from-pink-900/40 via-purple-900/30 to-indigo-950/80',
    glow: 'from-pink-500/20 to-purple-600/20',
    icon: Layout,
    tagColor: 'text-pink-400 bg-pink-500/10 border-pink-500/30',
  },
  'Development': {
    gradient: 'from-blue-900/40 via-indigo-900/30 to-slate-950',
    glow: 'from-blue-500/20 to-cyan-500/20',
    icon: Code2,
    tagColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  },
  'Web Development': {
    gradient: 'from-blue-900/40 via-indigo-900/30 to-slate-950',
    glow: 'from-blue-500/20 to-cyan-500/20',
    icon: Globe,
    tagColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
  },
  'Next.js': {
    gradient: 'from-slate-900 via-indigo-950 to-slate-950',
    glow: 'from-cyan-500/20 to-blue-600/20',
    icon: Code2,
    tagColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
  },
  'MERN': {
    gradient: 'from-emerald-900/40 via-teal-900/30 to-slate-950',
    glow: 'from-emerald-500/20 to-teal-500/20',
    icon: Layers,
    tagColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  },
  'Node.js': {
    gradient: 'from-green-900/40 via-emerald-900/30 to-slate-950',
    glow: 'from-green-500/20 to-emerald-600/20',
    icon: Cpu,
    tagColor: 'text-green-400 bg-green-500/10 border-green-500/30',
  },
  'SEO': {
    gradient: 'from-amber-900/40 via-orange-900/30 to-slate-950',
    glow: 'from-amber-500/20 to-orange-500/20',
    icon: Sparkles,
    tagColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  },
  'School ERP': {
    gradient: 'from-indigo-900/40 via-purple-900/30 to-slate-950',
    glow: 'from-indigo-500/20 to-violet-500/20',
    icon: Layers,
    tagColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
  },
}

export function BlogFeaturedImage({
  src,
  alt,
  title,
  category = 'Development',
  priority = false,
  className = '',
  aspectRatio = 'hero',
}: BlogFeaturedImageProps) {
  // If src is a placeholder service, treat as error/fallback immediately for a cleaner look
  const isPlaceholderUrl = !src || src.includes('placehold.co') || src.startsWith('/images/blogs/')
  const [hasError, setHasError] = useState(isPlaceholderUrl)
  const [isLoaded, setIsLoaded] = useState(false)

  const theme = CATEGORY_THEMES[category] || CATEGORY_THEMES['Development']
  const CategoryIcon = theme.icon

  const aspectClass =
    aspectRatio === 'hero'
      ? 'w-full aspect-[16/9] sm:aspect-[21/9]'
      : 'w-full aspect-[16/9]'

  return (
    <div
      className={`relative rounded-3xl overflow-hidden border border-border/80 bg-card shadow-2xl group transition-all ${aspectClass} ${className}`}
    >
      {/* If we have a valid image and no error */}
      {!hasError && src ? (
        <>
          {/* Loading shimmer skeleton */}
          {!isLoaded && (
            <div className="absolute inset-0 bg-muted/40 animate-pulse flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            </div>
          )}
          <img
            src={src}
            alt={alt || title}
            referrerPolicy="no-referrer"
            crossOrigin="anonymous"
            loading={priority ? 'eager' : 'lazy'}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {/* Subtle gradient overlay on top for rich aesthetics */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-black/30 pointer-events-none" />
        </>
      ) : (
        /* Fallback: Premium High-Tech Branded Banner */
        <div
          className={`w-full h-full relative p-6 sm:p-10 flex flex-col justify-between overflow-hidden bg-gradient-to-br ${theme.gradient} border border-border/50`}
        >
          {/* Background Ambient Glows */}
          <div
            className={`absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br ${theme.glow} blur-3xl pointer-events-none opacity-60`}
          />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.07] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"
          />

          {/* Top Bar: Category & Icon */}
          <div className="relative z-10 flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border backdrop-blur-md ${theme.tagColor}`}
            >
              <CategoryIcon className="w-3.5 h-3.5" />
              {category}
            </span>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-background/40 backdrop-blur-md border border-border/50 text-[11px] font-semibold text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>DevForDevs Tech Insights</span>
            </div>
          </div>

          {/* Center: Title & Tech Glyphs */}
          <div className="relative z-10 my-auto py-2">
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-snug drop-shadow-md line-clamp-3">
              {title}
            </h2>
          </div>

          {/* Bottom Bar: Brand Watermark & Link */}
          <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/10 text-xs text-white/70">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center font-black text-primary text-[10px]">
                DFD
              </div>
              <span className="font-semibold text-white/90">DevForDevs Academy</span>
            </div>
            <div className="flex items-center gap-1 text-primary font-medium text-xs">
              <span>Read Full Article</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
