import React from 'react'
import type { ProjectChart } from '@/lib/portfolio-data'

interface ProjectAnalyticsChartsProps {
  charts: ProjectChart[]
}

export function ProjectAnalyticsCharts({ charts }: ProjectAnalyticsChartsProps) {
  if (!charts || charts.length === 0) return null

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
          SYSTEM METRICS &amp; ARCHITECTURE BREAKDOWN
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground mb-2">
          Data Visualizations &amp; Module Distribution
        </h2>
        <p className="text-sm text-muted-foreground">
          Verified module counts, content scale, and progression architecture from the shipped codebase.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {charts.map((chart, cIdx) => {
          const maxVal = Math.max(...chart.items.map((item) => item.value), 1)
          const totalVal = chart.items.reduce((acc, item) => acc + item.value, 0)

          return (
            <div
              key={cIdx}
              className="p-6 sm:p-7 rounded-3xl bg-card border border-border shadow-sm flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground">{chart.title}</h3>
                  {chart.badge && (
                    <span className="px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold shrink-0">
                      {chart.badge}
                    </span>
                  )}
                </div>
                {chart.subtitle && (
                  <p className="text-xs text-muted-foreground leading-relaxed">{chart.subtitle}</p>
                )}
              </div>

              {chart.type === 'donut' ? (
                <div className="flex flex-col sm:flex-row items-center gap-6 py-2">
                  <div className="relative w-40 h-40 shrink-0">
                    <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                      <circle
                        cx="60"
                        cy="60"
                        r="46"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="16"
                        className="text-border/50"
                      />
                      {(() => {
                        const circumference = 2 * Math.PI * 46
                        let offset = 0
                        return chart.items.map((item, idx) => {
                          const fraction = totalVal > 0 ? item.value / totalVal : 0
                          const dash = fraction * circumference
                          const currentOffset = offset
                          offset += dash
                          const strokeColor = item.color || ['#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'][idx % 5]
                          return (
                            <circle
                              key={item.label}
                              cx="60"
                              cy="60"
                              r="46"
                              fill="none"
                              stroke={strokeColor}
                              strokeWidth="16"
                              strokeDasharray={`${dash} ${circumference}`}
                              strokeDashoffset={-currentOffset}
                              strokeLinecap="butt"
                            />
                          )
                        })
                      })()}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-2xl font-black text-foreground">{totalVal}</span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {chart.totalLabel || 'Total'}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 w-full space-y-2.5">
                    {chart.items.map((item, idx) => {
                      const pct = totalVal > 0 ? Math.round((item.value / totalVal) * 100) : 0
                      const color = item.color || ['#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'][idx % 5]
                      return (
                        <div key={item.label} className="flex items-center justify-between gap-3 text-xs">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: color }}
                            />
                            <span className="font-semibold text-foreground truncate">{item.label}</span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-bold text-foreground">{item.displayValue ?? item.value}</span>
                            <span className="text-[11px] text-muted-foreground">({pct}%)</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {chart.items.map((item, idx) => {
                    const widthPct = Math.max(8, Math.round((item.value / maxVal) * 100))
                    const barColor = item.color || ['#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6'][idx % 6]
                    return (
                      <div key={item.label} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-foreground">{item.label}</span>
                          <span className="font-bold text-primary shrink-0">
                            {item.displayValue ?? item.value}
                          </span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-background border border-border/60 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${widthPct}%`, backgroundColor: barColor }}
                          />
                        </div>
                        {item.note && (
                          <p className="text-[11px] text-muted-foreground">{item.note}</p>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}

              {chart.footnote && (
                <div className="pt-3 border-t border-border/60 text-[11px] text-muted-foreground">
                  {chart.footnote}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
