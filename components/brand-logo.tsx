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
  size = 40,
  showText = true,
  subtitle = 'Tech & IT Institute',
}: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* High-Tech Yellow & Titanium Emblem */}
      <div
        className="relative shrink-0 rounded-xl p-[1.5px] bg-gradient-to-br from-amber-400 via-yellow-300 to-amber-600 shadow-lg shadow-amber-500/20 group-hover:shadow-amber-400/35 transition-all duration-300 group-hover:scale-105"
        style={{ width: size, height: size }}
      >
        <div className="w-full h-full rounded-[10px] bg-[#08090d] flex items-center justify-center relative overflow-hidden">
          {/* Subtle background golden grid ray */}
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/15 via-transparent to-yellow-300/10 pointer-events-none" />

          {/* SVG Futuristic Golden {D} Developer Mark */}
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[82%] h-[82%] relative z-10 drop-shadow-[0_2px_12px_rgba(250,204,21,0.5)]"
          >
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fffbeb" />
                <stop offset="35%" stopColor="#fde047" />
                <stop offset="70%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
              <linearGradient id="goldBright" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#facc15" />
              </linearGradient>
            </defs>

            {/* Left Golden Curly Brace '{' */}
            <path
              d="M 28 20 C 21 20 18 26 18 36 C 18 43 14 47 9 50 C 14 53 18 57 18 64 C 18 74 21 80 28 80"
              stroke="url(#goldGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Right Golden Curly Brace '}' */}
            <path
              d="M 72 20 C 79 20 82 26 82 36 C 82 43 86 47 91 50 C 86 53 82 57 82 64 C 82 74 79 80 72 80"
              stroke="url(#goldGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Center Golden 'D' Monogram */}
            <path
              d="M 36 26 L 52 26 C 66 26 73 35 73 50 C 73 65 66 74 52 74 L 36 74 Z"
              stroke="url(#goldGrad)"
              strokeWidth="6"
              strokeLinejoin="round"
            />

            {/* Inner Modern Cut & Golden Core */}
            <path
              d="M 44 35 L 50 35 C 60 35 63 41 63 50 C 63 59 60 65 50 65 L 44 65 Z"
              fill="url(#goldGrad)"
              opacity="0.25"
            />
            
            {/* Inner Diagonal Accent Slash */}
            <path
              d="M 44 35 L 52 65"
              stroke="url(#goldBright)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1">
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
      )}
    </div>
  )
}
