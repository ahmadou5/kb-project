"use client"

import { useEffect, useState } from "react"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  Laptop,
  MessageSquare,
  RefreshCw,
  SlidersHorizontal,
  Target,
  TrendingUp,
} from "lucide-react"
import { Button, Card, Skeleton, StepFlowBar } from "@/components/ui"
import { ScoreGauge } from "@/components/charts/score-gauge"
import { AssessmentSparkline } from "@/components/charts/assessment-sparkline"
import { AuthGate, useAuth } from "@/src/context/auth-context"
import { useStudentPerformance } from "@/src/hooks/use-student-performance"
import { computeNucGradeInfo } from "@/src/lib/nuc-grading"
import { FEATURE_WEIGHTS, RISK_THRESHOLDS } from "@/src/constants"
import type { InterventionRecord } from "@/app/api/interventions/route"

function averageScore(scores: number[] | undefined): number {
  if (!scores || scores.length === 0) return 0
  return Number(
    (
      scores.reduce((sum, val) => sum + Number(val || 0), 0) / scores.length
    ).toFixed(1)
  )
}

type StudentStep = "standing" | "assessments" | "plan"

function StudentPortalContent() {
  const { user } = useAuth()
  const studentId = String(user?.student_id || 1)
  const { performance, loading, error, refresh } =
    useStudentPerformance(studentId)

  const [activeStep, setActiveStep] = useState<StudentStep>("standing")
  const [interventions, setInterventions] = useState<InterventionRecord[]>([])

  // What-If Simulator state (pure render logic)
  const [simAttendance, setSimAttendance] = useState<number | null>(null)
  const [simLms, setSimLms] = useState<number | null>(null)
  const [simNextTest, setSimNextTest] = useState<number | null>(null)

  useEffect(() => {
    fetch("/api/interventions", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .then((payload) => {
        if (Array.isArray(payload.data)) setInterventions(payload.data)
      })
      .catch(() => {})
  }, [])

  if (loading) {
    return (
      <main
        className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6"
        aria-busy="true"
        aria-label="Loading your student performance dashboard"
      >
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-72 w-full" />
      </main>
    )
  }

  if (error || !performance) {
    return (
      <main className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-12">
        <Card className="p-6 border-rose-200 dark:border-rose-900/60 space-y-4">
          <div>
            <h1 className="text-lg font-semibold text-rose-700 dark:text-rose-300">
              Unable to Load Your Performance Profile
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 text-pretty">
              {error || "No performance record found for your student account."}
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => refresh()}>
            <RefreshCw className="size-3.5" aria-hidden="true" />
            <span>Retry Loading Profile</span>
          </Button>
        </Card>
      </main>
    )
  }

  const {
    assignment_scores,
    test_results,
    quiz_grades,
    attendance_percentage,
    lms_engagement_score,
    sponsor_support_score,
    student,
    prediction,
  } = performance

  const assignmentAvg = averageScore(assignment_scores)
  const testAvg = averageScore(test_results)
  const quizAvg = averageScore(quiz_grades)
  const caAvg = Number(((assignmentAvg + testAvg + quizAvg) / 3).toFixed(1))

  const nuc = computeNucGradeInfo(prediction?.predicted_score ?? caAvg, caAvg)

  const attendanceColor =
    attendance_percentage < 50
      ? "text-rose-700 dark:text-rose-400"
      : attendance_percentage < 75
      ? "text-amber-700 dark:text-amber-400"
      : "text-emerald-700 dark:text-emerald-400"

  const attendanceBarColor =
    attendance_percentage < 50
      ? "bg-rose-600 dark:bg-rose-500"
      : attendance_percentage < 75
      ? "bg-amber-500 dark:bg-amber-400"
      : "bg-emerald-600 dark:bg-emerald-500"

  const riskBadgeStyle =
    prediction?.risk_category === "AT_RISK"
      ? "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800"
      : prediction?.risk_category === "WARNING"
      ? "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800"
      : "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"

  const riskLabel =
    prediction?.risk_category === "AT_RISK"
      ? "At Risk — Advising Needed"
      : prediction?.risk_category === "WARNING"
      ? "Academic Warning"
      : "Good Academic Standing"

  const forecastDrivers = [
    {
      label: "Lecture Attendance",
      value: `${attendance_percentage.toFixed(1)}%`,
      benchmark: "75.0% min",
      delta: attendance_percentage - 75,
      positive: attendance_percentage >= 75,
    },
    {
      label: "Assignment Average",
      value: `${assignmentAvg.toFixed(1)}%`,
      benchmark: "60.0% target",
      delta: assignmentAvg - 60,
      positive: assignmentAvg >= 60,
    },
    {
      label: "Mid-Semester Tests",
      value: `${testAvg.toFixed(1)}%`,
      benchmark: "60.0% target",
      delta: testAvg - 60,
      positive: testAvg >= 60,
    },
    {
      label: "LMS Engagement",
      value: `${lms_engagement_score.toFixed(1)} / 100`,
      benchmark: "60.0 target",
      delta: lms_engagement_score - 60,
      positive: lms_engagement_score >= 60,
    },
  ]

  // Pure render calculation for What-If Simulator
  const effectiveSimAtt = simAttendance ?? attendance_percentage
  const effectiveSimLms = simLms ?? lms_engagement_score
  const effectiveSimTest = simNextTest ?? testAvg
  const simulatedTestAvg =
    test_results.length > 0
      ? (test_results.reduce((a, b) => a + b, 0) + effectiveSimTest) /
        (test_results.length + 1)
      : effectiveSimTest
  const simulatedScore = Math.max(
    0,
    Math.min(
      100,
      Number(
        (
          effectiveSimAtt * FEATURE_WEIGHTS.attendance +
          assignmentAvg * FEATURE_WEIGHTS.assignmentAvg +
          simulatedTestAvg * FEATURE_WEIGHTS.testAvg +
          effectiveSimLms * FEATURE_WEIGHTS.lmsEngagement +
          quizAvg * FEATURE_WEIGHTS.quizAvg +
          (sponsor_support_score ?? 75) * FEATURE_WEIGHTS.sponsorSupport
        ).toFixed(1)
      )
    )
  )
  const simulatedDelta = Number(
    (simulatedScore - (prediction?.predicted_score ?? simulatedScore)).toFixed(1)
  )
  const simulatedNuc = computeNucGradeInfo(simulatedScore, caAvg)
  const simulatedTier =
    simulatedScore < RISK_THRESHOLDS.AT_RISK_MAX
      ? "At Risk"
      : simulatedScore < RISK_THRESHOLDS.WARNING_MAX
      ? "Warning"
      : "Good Standing"

  const flowSteps = [
    {
      id: "standing",
      stepNumber: 1,
      label: "Standing & Exam Target",
      description: "Forecast, 5.0 GP & 30/70 exam target",
      badge: `${nuc.letter} · ${nuc.gradePoint.toFixed(1)}`,
    },
    {
      id: "assessments",
      stepNumber: 2,
      label: "Assessments & Drivers",
      description: "CA sparklines & benchmark factors",
      badge: `${caAvg.toFixed(1)}%`,
    },
    {
      id: "plan",
      stepNumber: 3,
      label: "Study Plan & Simulator",
      description: "Action checklist & What-If sliders",
      badge: prediction?.recommendations.length ?? 0,
    },
  ]

  return (
    <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Compact Student Profile Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="size-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
            <GraduationCap className="size-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 text-balance">
                {student?.name || user?.name}
              </h1>
              <span className="rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-0.5 text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
                {student?.matric_number || user?.matric_number || "UG22CSC2099"}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {student?.department || "Computer Science"} ·{" "}
              {student?.year_level
                ? student.year_level.replace("_", " ")
                : "YEAR 4"}{" "}
              · 2025/2026 Academic Session
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold self-start sm:self-auto ${riskBadgeStyle}`}
        >
          {prediction?.risk_category === "AT_RISK" ? (
            <AlertTriangle className="size-3.5" aria-hidden="true" />
          ) : (
            <Award className="size-3.5" aria-hidden="true" />
          )}
          {riskLabel}
        </span>
      </div>

      {/* 3-Step Horizontal Flow Navigation */}
      <StepFlowBar
        steps={flowSteps}
        activeStepId={activeStep}
        onSelectStep={(id) => setActiveStep(id as StudentStep)}
      />

      {/* STEP 1: Standing & NUC 30/70 Exam Target */}
      {activeStep === "standing" && prediction && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Forecast Gauge Card */}
            <Card className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Academic Standing Forecast
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Active model: {prediction.model_label}
                  </p>
                </div>
                <span className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                  Projected GP: {nuc.gradePoint.toFixed(1)} / 5.0
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-8">
                <ScoreGauge
                  score={prediction.predicted_score}
                  lower={prediction.confidence_interval_lower}
                  upper={prediction.confidence_interval_upper}
                  riskCategory={prediction.risk_category}
                  size={196}
                />

                <div className="flex-1 w-full space-y-4">
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800 p-3.5 text-xs tabular-nums">
                    <span className="text-slate-500 dark:text-slate-400 block">
                      NUC 5.0 Classification
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Grade {nuc.letter} ({nuc.gradePoint.toFixed(1)} GP) ·{" "}
                      {nuc.classification}
                    </span>
                  </div>

                  {/* Class Probability Breakdown */}
                  <div className="space-y-2.5 tabular-nums">
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Class Probability Breakdown
                    </p>
                    {(
                      [
                        {
                          label: "Good Standing",
                          pct: Math.round(
                            prediction.prediction_probability.GOOD_STANDING *
                              100
                          ),
                          textClass: "text-emerald-700 dark:text-emerald-400",
                          barClass: "bg-emerald-600 dark:bg-emerald-500",
                        },
                        {
                          label: "Warning",
                          pct: Math.round(
                            prediction.prediction_probability.WARNING * 100
                          ),
                          textClass: "text-amber-700 dark:text-amber-400",
                          barClass: "bg-amber-500 dark:bg-amber-400",
                        },
                        {
                          label: "At Risk",
                          pct: Math.round(
                            prediction.prediction_probability.AT_RISK * 100
                          ),
                          textClass: "text-rose-700 dark:text-rose-400",
                          barClass: "bg-rose-600 dark:bg-rose-500",
                        },
                      ] as const
                    ).map((item) => (
                      <div key={item.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className={`font-medium ${item.textClass}`}>
                            {item.label}
                          </span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {item.pct.toFixed(1)}%
                          </span>
                        </div>
                        <div
                          className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
                          role="progressbar"
                          aria-label={`${item.label} probability`}
                          aria-valuenow={item.pct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div
                            className={`h-full w-full origin-left rounded-full ${item.barClass}`}
                            style={{ transform: `scaleX(${item.pct / 100})` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* NUC 30% CA / 70% Exam Target Calculator */}
            <Card className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div>
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    NUC 30/70 Exam Score Target
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 text-pretty">
                    Based on the Nigerian university 30% Continuous Assessment + 70% Final Examination split.
                  </p>
                </div>

                <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-4 tabular-nums">
                  <span className="text-xs font-medium text-emerald-800 dark:text-emerald-300 block">
                    Current Continuous Assessment (CA)
                  </span>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-slate-900 dark:text-slate-50">
                      {nuc.caOutOf30.toFixed(1)}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      / 30.0 marks ({caAvg.toFixed(1)}% CA avg)
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs tabular-nums">
                  <p className="font-medium text-slate-700 dark:text-slate-300">
                    Final Exam Score Needed (out of 70.0):
                  </p>

                  <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 px-3.5 py-2.5">
                    <span className="text-slate-600 dark:text-slate-400">
                      To Avoid Carryover (Pass · 40.0%)
                    </span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {nuc.examNeededForPass.toFixed(1)} / 70
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 px-3.5 py-2.5">
                    <span className="text-slate-600 dark:text-slate-400">
                      For Good Standing (Grade B · 60.0%)
                    </span>
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                      {nuc.examNeededForGood.toFixed(1)} / 70
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 px-3.5 py-2.5">
                    <span className="text-slate-600 dark:text-slate-400">
                      For First Class Band (Grade A · 70.0%)
                    </span>
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                      {nuc.examNeededForA.toFixed(1)} / 70
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setActiveStep("assessments")}
                >
                  <span>Next: Assessments &amp; Drivers</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Button>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* STEP 2: Continuous Assessment Sparklines & Forecast Drivers */}
      {activeStep === "assessments" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 tabular-nums">
            <Card className="p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Attendance
                  </p>
                  <CalendarCheck
                    className="size-4 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                </div>
                <p className={`mt-2 text-2xl font-bold ${attendanceColor}`}>
                  {attendance_percentage.toFixed(1)}%
                </p>
              </div>
              <div className="mt-4 space-y-1.5">
                <div
                  className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
                  role="progressbar"
                  aria-label="Lecture attendance percentage"
                  aria-valuenow={attendance_percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={`h-full w-full origin-left rounded-full ${attendanceBarColor}`}
                    style={{
                      transform: `scaleX(${Math.min(1, attendance_percentage / 100)})`,
                    }}
                  />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Target minimum: 75.0%
                </p>
              </div>
            </Card>

            <Card className="p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    LMS Engagement
                  </p>
                  <Laptop
                    className="size-4 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {lms_engagement_score.toFixed(1)}
                  <span className="text-sm font-normal text-slate-400">
                    {" "}
                    / 100
                  </span>
                </p>
              </div>
              <div className="mt-4 space-y-1.5">
                <div
                  className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
                  role="progressbar"
                  aria-label="LMS engagement score"
                  aria-valuenow={lms_engagement_score}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full w-full origin-left rounded-full bg-emerald-600 dark:bg-emerald-500"
                    style={{
                      transform: `scaleX(${Math.min(1, lms_engagement_score / 100)})`,
                    }}
                  />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Portal activity index
                </p>
              </div>
            </Card>

            <Card className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Assignments Avg
                </p>
                <FileCheck2
                  className="size-4 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
                {assignmentAvg.toFixed(1)}%
              </p>
              <AssessmentSparkline
                scores={assignment_scores}
                prefix="A"
                label="Assignment"
              />
            </Card>

            <Card className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Quizzes Avg
                </p>
                <ClipboardCheck
                  className="size-4 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
                {quizAvg.toFixed(1)}%
              </p>
              <AssessmentSparkline
                scores={quiz_grades}
                prefix="Q"
                label="Quiz"
              />
            </Card>

            <Card className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Tests Avg
                </p>
                <BookOpen
                  className="size-4 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
                {testAvg.toFixed(1)}%
              </p>
              <AssessmentSparkline
                scores={test_results}
                prefix="T"
                label="Mid-Semester Test"
              />
            </Card>
          </div>

          {/* Local Factor Breakdown */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp
                className="size-4 text-emerald-700 dark:text-emerald-400"
                aria-hidden="true"
              />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                What&apos;s Driving Your Forecast
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 tabular-nums">
              {forecastDrivers.map((driver) => (
                <div
                  key={driver.label}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {driver.label}
                    </span>
                    {driver.positive ? (
                      <CheckCircle2
                        className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertTriangle
                        className="size-4 text-amber-600 dark:text-amber-400 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="text-xl font-bold text-slate-900 dark:text-slate-50">
                    {driver.value}
                  </p>
                  <p
                    className={`text-[11px] font-medium ${
                      driver.positive
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-rose-700 dark:text-rose-400"
                    }`}
                  >
                    {driver.delta >= 0
                      ? `+${driver.delta.toFixed(1)} vs ${driver.benchmark}`
                      : `${driver.delta.toFixed(1)} vs ${driver.benchmark}`}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveStep("standing")}
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>Back: Standing</span>
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setActiveStep("plan")}
              >
                <span>Next: Study Plan &amp; Simulator</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* STEP 3: Personalized Study Plan, Advisor Notes & What-If Simulator */}
      {activeStep === "plan" && prediction && (
        <div className="space-y-6">
          {/* Personalized Study Plan */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Target
                className="size-4 text-emerald-700 dark:text-emerald-400"
                aria-hidden="true"
              />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Personalized Study Plan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {prediction.recommendations.map((rec, i) => {
                const priorityBadge =
                  rec.severity === "high"
                    ? "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800"
                    : rec.severity === "medium"
                    ? "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800"
                    : "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"

                return (
                  <Card key={i} className="p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {i + 1}. {rec.area}
                        </h3>
                        <span
                          className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase ${priorityBadge}`}
                        >
                          {rec.severity} priority
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 text-pretty">
                        {rec.action}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <span>Current: {rec.current_metric}</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        Target: {rec.target_metric}
                      </span>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Advisor Notes (if any logged) */}
          {interventions.length > 0 && (
            <Card className="p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <MessageSquare
                  className="size-4 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span>Academic Advisor Notes</span>
              </div>
              <div className="space-y-2">
                {interventions.map((item) => (
                  <div
                    key={item.intervention_id}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {item.advisor_name} ·{" "}
                        {item.action_type.replace(/_/g, " ")}
                      </span>
                      <span className="font-mono text-[10px] uppercase text-emerald-700 dark:text-emerald-400">
                        {item.status.replace("_", " ")}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* What-If Simulator */}
          <Card className="p-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <SlidersHorizontal
                className="size-4 text-emerald-700 dark:text-emerald-400"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  What-If Academic Score Simulator
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Move the sliders to preview how improving attendance or your next test shifts your predicted grade.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1 tabular-nums">
                    <label
                      htmlFor="sim-attendance"
                      className="text-slate-700 dark:text-slate-300"
                    >
                      Target Attendance Percentage
                    </label>
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                      {effectiveSimAtt.toFixed(1)}%
                    </span>
                  </div>
                  <input
                    id="sim-attendance"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={effectiveSimAtt}
                    onChange={(e) => setSimAttendance(Number(e.target.value))}
                    className="w-full accent-emerald-700 dark:accent-emerald-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1 tabular-nums">
                    <label
                      htmlFor="sim-test"
                      className="text-slate-700 dark:text-slate-300"
                    >
                      Upcoming Test Score Target
                    </label>
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                      {effectiveSimTest.toFixed(1)}%
                    </span>
                  </div>
                  <input
                    id="sim-test"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={effectiveSimTest}
                    onChange={(e) => setSimNextTest(Number(e.target.value))}
                    className="w-full accent-emerald-700 dark:accent-emerald-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1 tabular-nums">
                    <label
                      htmlFor="sim-lms"
                      className="text-slate-700 dark:text-slate-300"
                    >
                      Target LMS Engagement Score
                    </label>
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                      {effectiveSimLms.toFixed(1)} / 100
                    </span>
                  </div>
                  <input
                    id="sim-lms"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={effectiveSimLms}
                    onChange={(e) => setSimLms(Number(e.target.value))}
                    className="w-full accent-emerald-700 dark:accent-emerald-500"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-5 space-y-3 tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Simulated Forecast
                  </span>
                  <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    {simulatedTier} · {simulatedNuc.letter} (
                    {simulatedNuc.gradePoint.toFixed(1)} GP)
                  </span>
                </div>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-bold text-slate-900 dark:text-slate-50">
                    {simulatedScore.toFixed(1)}%
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      simulatedDelta > 0
                        ? "text-emerald-700 dark:text-emerald-400"
                        : simulatedDelta < 0
                        ? "text-rose-700 dark:text-rose-400"
                        : "text-slate-500"
                    }`}
                  >
                    {simulatedDelta > 0
                      ? `+${simulatedDelta.toFixed(1)}%`
                      : `${simulatedDelta.toFixed(1)}%`}{" "}
                    vs current
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 text-pretty">
                  Local estimate only — does not alter official university records.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSimAttendance(null)
                    setSimLms(null)
                    setSimNextTest(null)
                  }}
                >
                  Reset Sliders
                </Button>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-start">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveStep("assessments")}
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>Back: Assessments &amp; Drivers</span>
              </Button>
            </div>
          </Card>
        </div>
      )}
    </main>
  )
}

export default function StudentPage() {
  return (
    <AuthGate
      allowedRoles={["STUDENT"]}
      pageTitle="Personal Student Performance Portal"
    >
      <StudentPortalContent />
    </AuthGate>
  )
}
