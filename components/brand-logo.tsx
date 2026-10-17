'use client'

import React from 'react'

interface BrandLogoProps {
  className?: string
  size?: number
  showText?: boolean
  subtitle?: string
}

export function BrandLogo({
  className = '',
  showText = true,
  subtitle = 'Tech & IT Institute',
}: BrandLogoProps) {
  if (!showText) return null

  return (
    <div className={`flex flex-col text-left select-none ${className}`}>
      <div className="flex items-center gap-1.5">
        <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent group-hover:brightness-110 transition-all">
          DevforDevs
        </span>
        <span className="w-2 h-2 rounded-full bg-amber-400 shadow-sm shadow-amber-400/80 animate-pulse" />
      </div>
      {subtitle && (
        <span className="text-[9px] tracking-widest uppercase font-semibold text-muted-foreground -mt-1 hidden sm:block">
          {subtitle}
        </span>
      )}
    </div>
  )
}
