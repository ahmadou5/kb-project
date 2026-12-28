"use client"

import * as React from "react"
import type { RiskCategory } from "@/prisma"

export interface ScoreGaugeProps {
  score: number
  lower?: number
  upper?: number
  riskCategory?: RiskCategory
  size?: number
  label?: string
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  }
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle)
  const end = polarToCartesian(cx, cy, r, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1"
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`
}

export const ScoreGauge = React.memo(function ScoreGauge({
  score,
  lower,
  upper,
  riskCategory = "GOOD_STANDING",
  size = 188,
  label = "Predicted Score",
}: ScoreGaugeProps) {
  const clamped = Math.max(0, Math.min(100, Number(score || 0)))
  const startAngle = -120
  const totalSweep = 240
  const scoreAngle = startAngle + (clamped / 100) * totalSweep

  const cx = 100
  const cy = 100
  const r = 76

  const trackPath = describeArc(cx, cy, r, startAngle, startAngle + totalSweep)
  const valuePath =
    clamped > 0.5 ? describeArc(cx, cy, r, startAngle, scoreAngle) : ""

  const ciLower =
    lower !== undefined ? Math.max(0, Math.min(100, Number(lower))) : undefined
  const ciUpper =
    upper !== undefined ? Math.max(0, Math.min(100, Number(upper))) : undefined
  const ciPath =
    ciLower !== undefined && ciUpper !== undefined && ciUpper > ciLower
      ? describeArc(
          cx,
          cy,
          r + 10,
          startAngle + (ciLower / 100) * totalSweep,
          startAngle + (ciUpper / 100) * totalSweep
        )
      : ""

  const strokeColor =
    riskCategory === "AT_RISK"
      ? "stroke-rose-600 dark:stroke-rose-500"
      : riskCategory === "WARNING"
      ? "stroke-amber-500 dark:stroke-amber-400"
      : "stroke-emerald-600 dark:stroke-emerald-500"

  const ciStrokeColor =
    riskCategory === "AT_RISK"
      ? "stroke-rose-400/70 dark:stroke-rose-400/60"
      : riskCategory === "WARNING"
      ? "stroke-amber-400/70 dark:stroke-amber-300/60"
      : "stroke-emerald-500/60 dark:stroke-emerald-400/60"

  // NUC-aligned threshold ticks: 40% (At Risk), 60% (Good Standing), 70% (Distinction)
  const thresholds = [
    { value: 40, label: "40" },
    { value: 60, label: "60" },
    { value: 70, label: "70" },
  ]

  return (
    <div
      className="relative inline-flex flex-col items-center justify-center shrink-0"
      style={{ width: size, height: size * 0.84 }}
      role="img"
      aria-label={`${label}: ${clamped.toFixed(1)}%${
        ciLower !== undefined && ciUpper !== undefined
          ? `, 95% confidence interval ${ciLower.toFixed(1)}% to ${ciUpper.toFixed(1)}%`
          : ""
      }`}
    >
      <svg
        viewBox="0 0 200 168"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {/* Background track */}
        <path
          d={trackPath}
          fill="none"
          strokeWidth="12"
          strokeLinecap="round"
          className="stroke-slate-200 dark:stroke-slate-800"
        />

        {/* 95% Confidence Interval outer arc */}
        {ciPath && (
          <path
            d={ciPath}
            fill="none"
            strokeWidth="3.5"
            strokeLinecap="round"
            className={ciStrokeColor}
          />
        )}

        {/* Active score arc */}
        {valuePath && (
          <path
            d={valuePath}
            fill="none"
            strokeWidth="12"
            strokeLinecap="round"
            className={strokeColor}
          />
        )}

        {/* NUC threshold ticks */}
        {thresholds.map((t) => {
          const angle = startAngle + (t.value / 100) * totalSweep
          const inner = polarToCartesian(cx, cy, r - 9, angle)
          const outer = polarToCartesian(cx, cy, r - 3, angle)
          return (
            <line
              key={t.value}
              x1={inner.x}
              y1={inner.y}
              x2={outer.x}
              y2={outer.y}
              strokeWidth="1.5"
              className="stroke-slate-400 dark:stroke-slate-500"
            />
          )
        })}
      </svg>

      <div className="absolute inset-x-0 top-[52%] -translate-y-1/2 flex flex-col items-center text-center pointer-events-none">
        <span
          className={`${
            size < 175 ? "text-2xl" : "text-3xl"
          } font-bold text-slate-900 dark:text-slate-50 tabular-nums leading-none`}
        >
          {clamped.toFixed(1)}%
        </span>
        <span className="mt-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {label}
        </span>
        {ciLower !== undefined && ciUpper !== undefined && (
          <span className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
            CI {ciLower.toFixed(1)}%–{ciUpper.toFixed(1)}%
          </span>
        )}
      </div>
    </div>
  )
})
ScoreGauge.displayName = "ScoreGauge"

