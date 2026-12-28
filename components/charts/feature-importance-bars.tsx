"use client"

import * as React from "react"
import type { FeatureImportanceItem } from "@/prisma"

export interface FeatureImportanceBarsProps {
  items: FeatureImportanceItem[]
}

const CONTEXTUAL_KEYS = new Set(["sponsor_support", "year_level"])

export const FeatureImportanceBars = React.memo(function FeatureImportanceBars({
  items,
}: FeatureImportanceBarsProps) {
  if (!items || items.length === 0) return null

  // Explicit 0% to 40% honest axis scale so 31.2% renders cleanly at 31.2 / 40 = 78% of the labeled 40% scale
  const maxAxisPct = 40
  const ticks = [0, 10, 20, 30, 40]

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        {items.map((item, idx) => {
          const pct = Number((item.importance * 100).toFixed(1))
          const ratio = Math.min(1, pct / maxAxisPct)
          const isContextual = CONTEXTUAL_KEYS.has(item.key)

          return (
            <div key={item.key} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm tabular-nums">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    {idx + 1}. {item.feature}
                  </span>
                  {isContextual && (
                    <span className="rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-400">
                      Contextual Dataset Feature
                    </span>
                  )}
                </div>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  {pct.toFixed(1)}% ({item.importance.toFixed(3)})
                </span>
              </div>

              <div
                className="relative w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
                role="progressbar"
                aria-label={`${item.feature} importance weight`}
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={maxAxisPct}
              >
                <div
                  className="h-full w-full origin-left rounded-full bg-emerald-700 dark:bg-emerald-500 transition-transform duration-200 ease-out"
                  style={{ transform: `scaleX(${ratio})` }}
                />
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 text-pretty">
                {item.description}
              </p>
            </div>
          )
        })}
      </div>

      {/* Explicit Axis Ticks */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
          {ticks.map((t) => (
            <span key={t}>{t}%</span>
          ))}
        </div>
        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
          Normalized Gini importance scale (0%–40% max weight axis). Contextual dataset features are collected during enrollment surveys; assessment features update live.
        </p>
      </div>
    </div>
  )
})
FeatureImportanceBars.displayName = "FeatureImportanceBars"

