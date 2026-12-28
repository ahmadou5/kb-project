"use client"

import { useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  FileJson,
  FileSpreadsheet,
  RefreshCw,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react"
import {
  AlertDialog,
  Button,
  Card,
  Skeleton,
  StepFlowBar,
} from "@/components/ui"
import { ClassifierBenchmarkChart } from "@/components/charts/classifier-benchmark-chart"
import { FeatureImportanceBars } from "@/components/charts/feature-importance-bars"
import { AuthGate } from "@/src/context/auth-context"
import { useModels } from "@/src/hooks/use-models"
import { formatAccuracy } from "@/src/lib/utils"
import type { ModelTypeKey } from "@/prisma"

type AnalyticsStep = "compare" | "diagnostics" | "features"

function DashboardContent() {
  const { models, summary, loading, training, error, trainModel } =
    useModels("list")
  const [activeStep, setActiveStep] = useState<AnalyticsStep>("compare")
  const [selectedModelKey, setSelectedModelKey] = useState<ModelTypeKey>(
    "EXTRA_TREE_CLASSIFIER"
  )
  const [confirmRetrainKey, setConfirmRetrainKey] =
    useState<ModelTypeKey | null>(null)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  const activeModel =
    models.find((m) => m.model_key === selectedModelKey) ?? models[0] ?? null
  const confirmModelObj = models.find((m) => m.model_key === confirmRetrainKey)

  const handleConfirmedRetrain = async () => {
    if (!confirmRetrainKey) return
    const targetKey = confirmRetrainKey
    setStatusMessage(null)
    try {
      const res = await trainModel(targetKey)
      setSelectedModelKey(targetKey)
      setStatusMessage(
        `Retrained ${res.model_type} on ${
          res.training_samples
        } student records — Accuracy: ${formatAccuracy(res.accuracy)}`
      )
    } catch {
      // Error surfaced via hook
    } finally {
      setConfirmRetrainKey(null)
    }
  }

  const handleExportJSON = async () => {
    const res = await fetch("/api/performance/data")
    const cohortPayload = await res.json().catch(() => ({ data: [] }))
    const report = {
      project: "An AI web-based student performance prediction system",
      student: "Ibrahim Kabir Abdullahi (UG22CSC2099)",
      supervisor: "Dr Abubakar Ado Rogo",
      institution: "Department of Computer Science, Northwest University Kano",
      exported_at: new Date().toISOString(),
      summary,
      models,
      cohort_predictions: cohortPayload.data ?? [],
    }
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "nwu-student-performance-evaluation-report.json"
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleExportCSV = async () => {
    const res = await fetch("/api/performance/data")
    const cohortPayload = await res.json().catch(() => ({ data: [] }))
    const rows = Array.isArray(cohortPayload.data) ? cohortPayload.data : []
    const headers = [
      "Matric Number",
      "Student Name",
      "Department",
      "Level",
      "Attendance (%)",
      "LMS Score",
      "Predicted Score (%)",
      "Risk Category",
      "Confidence Interval",
    ]
    const csvLines = [
      headers.join(","),
      ...rows.map((entry: any) => {
        const s = entry.student
        const p = entry.performance
        const r = entry.prediction
        return [
          s?.matric_number ?? "",
          `"${(s?.name ?? "").replace(/"/g, '""')}"`,
          `"${(s?.department ?? "").replace(/"/g, '""')}"`,
          s?.year_level ?? "",
          Number(p?.attendance_percentage ?? 0).toFixed(1),
          Number(p?.lms_engagement_score ?? 0).toFixed(1),
          Number(r?.predicted_score ?? 0).toFixed(1),
          r?.risk_category ?? "",
          `"${Number(r?.confidence_interval_lower ?? 0).toFixed(1)}% - ${Number(
            r?.confidence_interval_upper ?? 0
          ).toFixed(1)}%"`,
        ].join(",")
      }),
    ]
    const blob = new Blob([csvLines.join("\n")], {
      type: "text/csv;charset=utf-8;",
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "nwu-student-risk-predictions.csv"
    link.click()
    URL.revokeObjectURL(url)
  }

  const flowSteps = [
    {
      id: "compare",
      stepNumber: 1,
      label: "Compare Classifiers",
      description: "Benchmark accuracy, precision & recall",
      badge: `${models.length} models`,
    },
    {
      id: "diagnostics",
      stepNumber: 2,
      label: "Per-Class Diagnostics",
      description: "Standing tier F1 & validation method",
      badge: activeModel ? formatAccuracy(activeModel.accuracy) : undefined,
    },
    {
      id: "features",
      stepNumber: 3,
      label: "Feature Drivers & Retrain",
      description: "Predictor weights & model updates",
    },
  ]

  if (loading) {
    return (
      <main
        className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6"
        aria-busy="true"
        aria-label="Loading model analytics"
      >
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-72 w-full" />
      </main>
    )
  }

  return (
    <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Compact Header & Export Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="size-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
            <BarChart3 className="size-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 text-balance">
              Machine Learning Model Analytics
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Active selection:{" "}
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {activeModel?.model_type}
              </span>{" "}
              ({formatAccuracy(activeModel?.accuracy ?? 0.995)} accuracy)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={handleExportCSV}>
            <FileSpreadsheet className="size-4" aria-hidden="true" />
            <span>Export CSV</span>
          </Button>
          <Button variant="secondary" size="sm" onClick={handleExportJSON}>
            <FileJson className="size-4" aria-hidden="true" />
            <span>Export JSON</span>
          </Button>
        </div>
      </div>

      {/* 3-Step Analytics Flow Bar */}
      <StepFlowBar
        steps={flowSteps}
        activeStepId={activeStep}
        onSelectStep={(id) => setActiveStep(id as AnalyticsStep)}
      />

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-sm text-rose-800 dark:text-rose-300"
        >
          {error}
        </div>
      )}

      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-sm text-emerald-900 dark:text-emerald-200 tabular-nums flex items-center gap-2"
        >
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* STEP 1: Compare Classifiers */}
      {activeStep === "compare" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {models.map((model) => {
              const isSelected = activeModel?.model_key === model.model_key
              return (
                <Card
                  key={model.model_id}
                  onClick={() => setSelectedModelKey(model.model_key)}
                  className={`cursor-pointer p-5 flex flex-col justify-between gap-4 transition-colors duration-150 ${
                    isSelected
                      ? "border-emerald-600 dark:border-emerald-500 ring-1 ring-emerald-600/25"
                      : "hover:border-slate-300 dark:hover:border-slate-700"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 uppercase">
                          <BrainCircuit className="size-3" aria-hidden="true" />
                          {model.training_samples} samples
                        </span>
                        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                          {model.model_type}
                        </h2>
                      </div>
                      <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 text-sm font-bold text-emerald-800 dark:text-emerald-300 tabular-nums">
                        {formatAccuracy(model.accuracy)}
                      </span>
                    </div>

                    <dl className="mt-4 grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs tabular-nums">
                      <div>
                        <dt className="text-slate-500">Precision</dt>
                        <dd className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                          {formatAccuracy(model.precision)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Recall</dt>
                        <dd className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                          {formatAccuracy(model.recall)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">F1-Score</dt>
                        <dd className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                          {formatAccuracy(model.f1_score)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {isSelected ? "Selected for Diagnostics ✓" : "Click to Select"}
                  </span>
                </Card>
              )
            })}
          </div>

          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <TrendingUp
                  className="size-4 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Comparative Classifier Benchmark Chart
                </h3>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setActiveStep("diagnostics")}
              >
                <span>Next: Per-Class Diagnostics</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Button>
            </div>
            <ClassifierBenchmarkChart
              models={models}
              selectedModelKey={selectedModelKey}
              onSelectModel={setSelectedModelKey}
            />
          </Card>
        </div>
      )}

      {/* STEP 2: Per-Class Diagnostics & Methodology */}
      {activeStep === "diagnostics" && activeModel && (
        <Card className="p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <SlidersHorizontal
                  className="size-4 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Per-Class Diagnostic Performance — {activeModel.model_type}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Precision, recall, and F1-score across each NUC academic standing tier.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(
              [
                {
                  key: "AT_RISK",
                  label: "At Risk (< 40.0%)",
                  badgeClass:
                    "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800",
                  barClass: "bg-rose-600 dark:bg-rose-500",
                },
                {
                  key: "WARNING",
                  label: "Warning (40.0% – 59.9%)",
                  badgeClass:
                    "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
                  barClass: "bg-amber-500 dark:bg-amber-400",
                },
                {
                  key: "GOOD_STANDING",
                  label: "Good Standing (≥ 60.0%)",
                  badgeClass:
                    "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
                  barClass: "bg-emerald-600 dark:bg-emerald-500",
                },
              ] as const
            ).map((tier) => {
              const metrics = activeModel.per_class_metrics[tier.key]
              const f1Pct = Number((metrics.f1_score * 100).toFixed(1))
              return (
                <div
                  key={tier.key}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${tier.badgeClass}`}
                    >
                      {tier.label}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-900 dark:text-slate-100">
                      F1 {formatAccuracy(metrics.f1_score)}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs tabular-nums">
                    <div>
                      <span className="text-slate-500 block">Precision</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {formatAccuracy(metrics.precision)}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Recall</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {formatAccuracy(metrics.recall)}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">F1-Score</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {formatAccuracy(metrics.f1_score)}
                      </span>
                    </div>
                  </div>

                  <div
                    className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
                    role="progressbar"
                    aria-label={`${tier.label} F1 score`}
                    aria-valuenow={f1Pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className={`h-full w-full origin-left rounded-full ${tier.barClass}`}
                      style={{ transform: `scaleX(${metrics.f1_score})` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
              <BookOpen
                className="size-3.5 text-emerald-700 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>Dataset &amp; Validation Methodology</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-pretty">
              Evaluated on 240 historical undergraduate records from Northwest University Kano using stratified 5-fold cross-validation across three NUC-aligned risk tiers (&lt;40.0%, 40.0–59.9%, ≥60.0%).
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveStep("compare")}
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back: Compare</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setActiveStep("features")}
            >
              <span>Next: Feature Drivers &amp; Retrain</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 3: Feature Importance Drivers & Retrain Action */}
      {activeStep === "features" && activeModel && (
        <Card className="p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Feature Importance Breakdown — {activeModel.model_type}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Relative predictive weight of academic, engagement, and contextual variables.
              </p>
            </div>

            <Button
              variant="primary"
              size="sm"
              disabled={training}
              onClick={() => setConfirmRetrainKey(activeModel.model_key)}
            >
              <RefreshCw
                className={`size-3.5 ${training ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>Retrain {activeModel.model_type}</span>
            </Button>
          </div>

          <FeatureImportanceBars items={activeModel.feature_importance} />

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-start">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveStep("diagnostics")}
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back: Per-Class Diagnostics</span>
            </Button>
          </div>
        </Card>
      )}

      {/* Retrain Confirmation AlertDialog */}
      <AlertDialog
        open={Boolean(confirmRetrainKey)}
        onClose={() => setConfirmRetrainKey(null)}
        onConfirm={handleConfirmedRetrain}
        loading={training}
        title={`Retrain ${confirmModelObj?.model_type || "Classifier"}?`}
        description="Retraining will recompute risk classifications and confidence intervals across all active student records using the selected model."
        confirmLabel="Retrain & Recompute"
        cancelLabel="Cancel"
      />
    </main>
  )
}

export default function DashboardPage() {
  return (
    <AuthGate
      allowedRoles={["INSTRUCTOR", "ADVISOR", "ADMIN"]}
      pageTitle="Machine Learning Model Analytics"
    >
      <DashboardContent />
    </AuthGate>
  )
}
