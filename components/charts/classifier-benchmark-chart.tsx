"use client"

import * as React from "react"
import type { ModelMetadataRecord, ModelTypeKey } from "@/prisma"

export interface ClassifierBenchmarkChartProps {
  models: ModelMetadataRecord[]
  selectedModelKey: ModelTypeKey
  onSelectModel: (key: ModelTypeKey) => void
}

const METRICS = [
  {
    key: "accuracy" as const,
    label: "Accuracy",
    fillClass: "fill-emerald-700 dark:fill-emerald-500",
    swatchClass: "bg-emerald-700 dark:bg-emerald-500",
  },
  {
    key: "precision" as const,
    label: "Precision",
    fillClass: "fill-slate-700 dark:fill-slate-400",
    swatchClass: "bg-slate-700 dark:bg-slate-400",
  },
  {
    key: "recall" as const,
    label: "Recall",
    fillClass: "fill-amber-500 dark:fill-amber-400",
    swatchClass: "bg-amber-500 dark:bg-amber-400",
  },
  {
    key: "f1_score" as const,
    label: "F1-Score",
    fillClass: "fill-teal-600 dark:fill-teal-400",
    swatchClass: "bg-teal-600 dark:bg-teal-400",
  },
]

export const ClassifierBenchmarkChart = React.memo(
  function ClassifierBenchmarkChart({
    models,
    selectedModelKey,
    onSelectModel,
  }: ClassifierBenchmarkChartProps) {
    if (!models || models.length === 0) return null

    // Zoomed Y-axis (80% to 100%) clearly labeled so 90.8% vs 95.0% vs 99.5% separation is readable
    const minVal = 80
    const maxVal = 100
    const ticks = [80, 85, 90, 95, 100]

    const chartHeight = 190
    const topPad = 16
    const bottomPad = 36
    const leftPad = 42
    const groupWidth = 175
    const chartWidth = leftPad + models.length * groupWidth + 24

    const valueToY = (pct: number) => {
      const clamped = Math.max(minVal, Math.min(maxVal, pct))
      const ratio = (clamped - minVal) / (maxVal - minVal)
      return topPad + chartHeight - ratio * chartHeight
    }

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Zoomed comparison scale (80.0%–100.0%) — click any classifier group to inspect its diagnostics below.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {METRICS.map((m) => (
              <span
                key={m.key}
                className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300"
              >
                <span
                  className={`size-2.5 rounded-xs inline-block ${m.swatchClass}`}
                  aria-hidden="true"
                />
                {m.label}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${chartWidth} ${topPad + chartHeight + bottomPad}`}
            className="w-full min-w-[520px] h-64"
            role="img"
            aria-label="Grouped bar chart comparing Accuracy, Precision, Recall, and F1-Score across Extra Tree Classifier, Random Forest, and Logistic Regression"
          >
            {/* Horizontal grid lines & Y-axis labels */}
            {ticks.map((tick) => {
              const y = valueToY(tick)
              return (
                <g key={tick}>
                  <line
                    x1={leftPad}
                    y1={y}
                    x2={chartWidth - 12}
                    y2={y}
                    strokeWidth="1"
                    className="stroke-slate-200 dark:stroke-slate-800"
                  />
                  <text
                    x={leftPad - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                  >
                    {tick}%
                  </text>
                </g>
              )
            })}

            {/* Model bar groups */}
            {models.map((model, gIdx) => {
              const groupX = leftPad + 20 + gIdx * groupWidth
              const isSelected = model.model_key === selectedModelKey
              const barW = 24
              const barGap = 8

              return (
                <g
                  key={model.model_id}
                  onClick={() => onSelectModel(model.model_key)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <rect
                      x={groupX - 10}
                      y={topPad - 6}
                      width={METRICS.length * (barW + barGap) - barGap + 20}
                      height={chartHeight + 34}
                      rx={8}
                      className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-300 dark:stroke-emerald-800"
                      strokeWidth="1"
                    />
                  )}

                  {METRICS.map((metric, mIdx) => {
                    const pct = Number(model[metric.key] || 0) * 100
                    const y = valueToY(pct)
                    const barH = Math.max(2, topPad + chartHeight - y)
                    const x = groupX + mIdx * (barW + barGap)

                    return (
                      <g key={metric.key}>
                        <title>{`${model.model_type} — ${metric.label}: ${pct.toFixed(1)}%`}</title>
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={barH}
                          rx={3}
                          className={metric.fillClass}
                        />
                        <text
                          x={x + barW / 2}
                          y={y - 5}
                          textAnchor="middle"
                          className="fill-slate-700 dark:fill-slate-300 text-[9px] font-mono font-medium"
                        >
                          {pct.toFixed(1)}
                        </text>
                      </g>
                    )
                  })}

                  <text
                    x={
                      groupX +
                      (METRICS.length * (barW + barGap) - barGap) / 2
                    }
                    y={topPad + chartHeight + 20}
                    textAnchor="middle"
                    className={`text-[11px] font-medium ${
                      isSelected
                        ? "fill-emerald-800 dark:fill-emerald-300 font-semibold"
                        : "fill-slate-700 dark:fill-slate-300"
                    }`}
                  >
                    {model.model_type}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>
    )
  }
)
ClassifierBenchmarkChart.displayName = "ClassifierBenchmarkChart"

