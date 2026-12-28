"use client"

import * as React from "react"

export interface AssessmentSparklineProps {
  scores: number[]
  prefix: string
  label: string
}

export const AssessmentSparkline = React.memo(function AssessmentSparkline({
  scores,
  prefix,
  label,
}: AssessmentSparklineProps) {
  const safeScores = scores && scores.length > 0 ? scores : []
  const avg =
    safeScores.length > 0
      ? safeScores.reduce((acc, v) => acc + Number(v || 0), 0) / safeScores.length
      : 0

  const delta =
    safeScores.length >= 2
      ? Number(safeScores[safeScores.length - 1]) - Number(safeScores[0])
      : 0

  if (safeScores.length === 0) {
    return (
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-3">
        No scores recorded yet
      </p>
    )
  }

  const width = 160
  const height = 44
  const gap = 8
  const barWidth = Math.max(
    14,
    Math.floor((width - gap * (safeScores.length - 1)) / safeScores.length)
  )
  const totalWidth =
    barWidth * safeScores.length + gap * (safeScores.length - 1)
  const avgY = height - Math.max(2, (avg / 100) * (height - 8))

  return (
    <div className="mt-3 space-y-2">
      <div className="flex items-center justify-between text-[11px] tabular-nums">
        <span className="text-slate-500 dark:text-slate-400">
          {safeScores.length} entries
        </span>
        <span
          className={
            delta > 0
              ? "font-medium text-emerald-700 dark:text-emerald-400"
              : delta < 0
              ? "font-medium text-rose-700 dark:text-rose-400"
              : "font-medium text-slate-500 dark:text-slate-400"
          }
        >
          {delta > 0 ? `+${delta.toFixed(1)}` : delta.toFixed(1)} trend
        </span>
      </div>

      <svg
        viewBox={`0 0 ${totalWidth} ${height + 16}`}
        className="w-full h-14 overflow-visible"
        role="img"
        aria-label={`${label} scores: ${safeScores
          .map((s, idx) => `${prefix}${idx + 1} ${Number(s).toFixed(1)}%`)
          .join(", ")}. Average ${avg.toFixed(1)}%.`}
      >
        {/* Average dashed line */}
        <line
          x1={0}
          y1={avgY}
          x2={totalWidth}
          y2={avgY}
          strokeDasharray="3 3"
          strokeWidth="1"
          className="stroke-slate-400/80 dark:stroke-slate-600"
        />

        {safeScores.map((raw, idx) => {
          const val = Math.max(0, Math.min(100, Number(raw || 0)))
          const barH = Math.max(4, (val / 100) * (height - 8))
          const x = idx * (barWidth + gap)
          const y = height - barH
          const fillClass =
            val < 40
              ? "fill-rose-500 dark:fill-rose-500"
              : val < 60
              ? "fill-amber-500 dark:fill-amber-400"
              : "fill-emerald-600 dark:fill-emerald-500"

          return (
            <g key={idx}>
              <title>{`${prefix}${idx + 1}: ${val.toFixed(1)}%`}</title>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barH}
                rx={3}
                className={fillClass}
              />
              <text
                x={x + barWidth / 2}
                y={height + 12}
                textAnchor="middle"
                className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono"
              >
                {prefix}
                {idx + 1}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
})
AssessmentSparkline.displayName = "AssessmentSparkline"

