"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface FlowStepItem {
  id: string
  stepNumber: number
  label: string
  description?: string
  badge?: string | number
}

export interface StepFlowBarProps {
  steps: FlowStepItem[]
  activeStepId: string
  onSelectStep: (stepId: string) => void
  className?: string
}

export const StepFlowBar = React.memo(function StepFlowBar({
  steps,
  activeStepId,
  onSelectStep,
  className,
}: StepFlowBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Workflow steps"
      className={cn(
        "grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1.5 shadow-2xs dark:shadow-none",
        className
      )}
    >
      {steps.map((step) => {
        const isActive = step.id === activeStepId
        return (
          <button
            key={step.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectStep(step.id)}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-emerald-400",
              isActive
                ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-200 dark:ring-emerald-800"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100"
            )}
          >
            <span
              className={cn(
                "size-7 shrink-0 rounded-full text-xs font-mono font-semibold flex items-center justify-center tabular-nums",
                isActive
                  ? "bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
              )}
            >
              {step.stepNumber}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold truncate">
                  {step.label}
                </span>
                {step.badge !== undefined && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums shrink-0",
                      isActive
                        ? "bg-emerald-700/10 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-200"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    )}
                  >
                    {step.badge}
                  </span>
                )}
              </div>
              {step.description && (
                <span className="block text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {step.description}
                </span>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
})
StepFlowBar.displayName = "StepFlowBar"

