"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface CohortRiskBarProps {
  goodStanding: number
  warning: number
  atRisk: number
  activeFilter: string
  onSelectFilter: (filter: "ALL" | "GOOD_STANDING" | "WARNING" | "AT_RISK") => void
}

export const CohortRiskBar = React.memo(function CohortRiskBar({
  goodStanding,
  warning,
  atRisk,
  activeFilter,
  onSelectFilter,
}: CohortRiskBarProps) {
  const total = goodStanding + warning + atRisk
  if (total === 0) return null

  const pctGood = (goodStanding / total) * 100
  const pctWarn = (warning / total) * 100
  const pctRisk = (atRisk / total) * 100

  const segments = [
    {
      id: "AT_RISK" as const,
      label: "At Risk",
      count: atRisk,
      pct: pctRisk,
      barClass: "bg-rose-600 hover:bg-rose-700 dark:bg-rose-500",
      dotClass: "bg-rose-600 dark:bg-rose-500",
    },
    {
      id: "WARNING" as const,
      label: "Warning",
      count: warning,
      pct: pctWarn,
      barClass: "bg-amber-500 hover:bg-amber-600 dark:bg-amber-400",
      dotClass: "bg-amber-500 dark:bg-amber-400",
    },
    {
      id: "GOOD_STANDING" as const,
      label: "Good Standing",
      count: goodStanding,
      pct: pctGood,
      barClass: "bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500",
      dotClass: "bg-emerald-600 dark:bg-emerald-500",
    },
  ]

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-medium text-slate-700 dark:text-slate-300">
          Cohort Risk Distribution (click any segment to filter)
        </span>
        <div className="flex flex-wrap items-center gap-3 tabular-nums">
          {segments.map((seg) => (
            <button
              key={seg.id}
              type="button"
              aria-pressed={activeFilter === seg.id}
              onClick={() =>
                onSelectFilter(activeFilter === seg.id ? "ALL" : seg.id)
              }
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-1.5 py-0.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-emerald-400",
                activeFilter === seg.id
                  ? "bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-semibold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              )}
            >
              <span
                className={cn("size-2 rounded-full shrink-0", seg.dotClass)}
                aria-hidden="true"
              />
              <span>
                {seg.label}: {seg.count} ({seg.pct.toFixed(1)}%)
              </span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 gap-0.5"
        role="group"
        aria-label="Cohort risk stratification bar"
      >
        {segments.map((seg) =>
          seg.count > 0 ? (
            <button
              key={seg.id}
              type="button"
              aria-label={`Filter ${seg.label}: ${seg.count} students (${seg.pct.toFixed(1)}%)`}
              aria-pressed={activeFilter === seg.id}
              onClick={() =>
                onSelectFilter(activeFilter === seg.id ? "ALL" : seg.id)
              }
              style={{ width: `${seg.pct}%` }}
              className={cn(
                "h-full transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700",
                seg.barClass,
                activeFilter !== "ALL" && activeFilter !== seg.id
                  ? "opacity-35"
                  : "opacity-100"
              )}
            />
          ) : null
        )}
      </div>
    </div>
  )
})
CohortRiskBar.displayName = "CohortRiskBar"

