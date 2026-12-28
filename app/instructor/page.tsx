"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpDown,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  Eye,
  FileSpreadsheet,
  MessageSquarePlus,
  Search,
  Target,
  Upload,
  Users,
} from "lucide-react"
import {
  Button,
  Card,
  Input,
  Modal,
  Select,
  Skeleton,
  StepFlowBar,
} from "@/components/ui"
import { CohortRiskBar } from "@/components/charts/cohort-risk-bar"
import { ScoreGauge } from "@/components/charts/score-gauge"
import { AssessmentSparkline } from "@/components/charts/assessment-sparkline"
import { AuthGate } from "@/src/context/auth-context"
import { useModels } from "@/src/hooks/use-models"
import { formatAccuracy } from "@/src/lib/utils"
import { computeNucGradeInfo } from "@/src/lib/nuc-grading"
import { FEATURE_WEIGHTS, RISK_THRESHOLDS } from "@/src/constants"
import type {
  CohortStudentEntry,
  CohortSummary,
} from "@/src/hooks/use-student-performance"
import type { RiskCategory } from "@/prisma"
import type {
  InterventionActionType,
  InterventionRecord,
} from "@/app/api/interventions/route"

function avg(arr: number[] | undefined): number {
  if (!arr || arr.length === 0) return 0
  return Number(
    (arr.reduce((a, b) => a + Number(b || 0), 0) / arr.length).toFixed(1)
  )
}

function parseScoresList(raw: string): number[] {
  return raw
    .split(",")
    .map((s) => Number(s.trim()))
    .filter((n) => !Number.isNaN(n) && n >= 0 && n <= 100)
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0] || ""}${parts[parts.length - 1][0] || ""}`.toUpperCase()
}

function getPrimaryRiskDriver(entry: CohortStudentEntry): {
  label: string
  tone: "risk" | "warn" | "good"
} {
  const p = entry.performance
  if (!p) return { label: "No Data", tone: "warn" }
  const att = p.attendance_percentage
  const assignAvg = avg(p.assignment_scores)
  const testAvg = avg(p.test_results)
  const lms = p.lms_engagement_score

  if (att < 50)
    return { label: `Critical Attendance (${att.toFixed(1)}%)`, tone: "risk" }
  if (testAvg < 45)
    return { label: `Low Tests (${testAvg.toFixed(1)}%)`, tone: "risk" }
  if (assignAvg < 45)
    return { label: `Low Coursework (${assignAvg.toFixed(1)}%)`, tone: "risk" }
  if (att < 75)
    return { label: `Attendance Drift (${att.toFixed(1)}%)`, tone: "warn" }
  if (lms < 60)
    return { label: `Low LMS Activity (${lms.toFixed(1)})`, tone: "warn" }
  if (testAvg < 60 || assignAvg < 60)
    return { label: "Borderline CA", tone: "warn" }
  return { label: "On Track", tone: "good" }
}

function RiskBadge({ category }: { category?: RiskCategory }) {
  if (category === "AT_RISK") {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/60 px-2.5 py-0.5 text-xs font-semibold text-rose-800 dark:text-rose-300">
        <span
          className="size-1.5 shrink-0 rounded-full bg-rose-600 dark:bg-rose-400"
          aria-hidden="true"
        />
        At Risk
      </span>
    )
  }
  if (category === "WARNING") {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
        <span
          className="size-1.5 shrink-0 rounded-full bg-amber-500 dark:bg-amber-400"
          aria-hidden="true"
        />
        Warning
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
      <span
        className="size-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
        aria-hidden="true"
      />
      Good Standing
    </span>
  )
}

const SAMPLE_CSV = `student_id,attendance_percentage,lms_engagement_score,assignment_scores,test_results,quiz_grades
9,68.0,62.0,"64,66,62,65","60,64,62","62,65,64,60"
3,62.5,58.0,"58,60,55,62","54,58,56","56,60,58,55"`

type InstructorStep = "triage" | "roster" | "record"
type SortField = "score" | "attendance" | "name"

function InstructorPortalContent() {
  const { models, loading: modelsLoading } = useModels("list")
  const [cohort, setCohort] = useState<CohortStudentEntry[]>([])
  const [summary, setSummary] = useState<CohortSummary | null>(null)
  const [interventions, setInterventions] = useState<InterventionRecord[]>([])
  const [cohortLoading, setCohortLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [bannerNotice, setBannerNotice] = useState<string | null>(null)

  // 3-Step Workspace State
  const [activeStep, setActiveStep] = useState<InstructorStep>("triage")

  // Filters & Risk-First Default Sort
  const [riskFilter, setRiskFilter] = useState<
    "ALL" | "AT_RISK" | "WARNING" | "GOOD_STANDING"
  >("ALL")
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [sortField, setSortField] = useState<SortField>("score")
  const [sortAsc, setSortAsc] = useState<boolean>(true)

  // Step 3: Guided Score Entry & CSV Batch Import State
  const [entryMode, setEntryMode] = useState<"single" | "csv">("single")
  const [editingStudentId, setEditingStudentId] = useState<string>("9")
  const [assignmentInput, setAssignmentInput] = useState("25, 31, 29, 27")
  const [testInput, setTestInput] = useState("28, 24, 30")
  const [quizInput, setQuizInput] = useState("22, 30, 26, 28")
  const [attendanceInput, setAttendanceInput] = useState("33")
  const [lmsInput, setLmsInput] = useState("24.5")
  const [formError, setFormError] = useState<string | null>(null)
  const [savingScore, setSavingScore] = useState(false)
  const [csvText, setCsvText] = useState(SAMPLE_CSV)
  const [importingCsv, setImportingCsv] = useState(false)

  // Closed-Loop Intervention Logging Modal
  const [interventionTarget, setInterventionTarget] =
    useState<CohortStudentEntry | null>(null)
  const [interventionType, setInterventionType] =
    useState<InterventionActionType>("ADVISING_SESSION")
  const [interventionNote, setInterventionNote] = useState("")
  const [savingIntervention, setSavingIntervention] = useState(false)
  const [interventionError, setInterventionError] = useState<string | null>(null)

  // Right-Anchored Diagnostic Student Details Sheet
  const [inspectingEntry, setInspectingEntry] =
    useState<CohortStudentEntry | null>(null)

  const fetchAll = useCallback(async () => {
    setCohortLoading(true)
    setError(null)
    try {
      const [cohortRes, intRes] = await Promise.all([
        fetch("/api/performance/data", { credentials: "include" }),
        fetch("/api/interventions", { credentials: "include" }),
      ])
      if (!cohortRes.ok) throw new Error("Failed to load student cohort")
      const cohortPayload = await cohortRes.json()
      const intPayload = intRes.ok ? await intRes.json() : { data: [] }

      setCohort(Array.isArray(cohortPayload.data) ? cohortPayload.data : [])
      setSummary(cohortPayload.summary || null)
      setInterventions(Array.isArray(intPayload.data) ? intPayload.data : [])
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setCohortLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  const jumpToEditStudent = (entry: CohortStudentEntry) => {
    setEditingStudentId(String(entry.student.student_id))
    setAssignmentInput(
      entry.performance?.assignment_scores?.join(", ") || "70, 75, 72"
    )
    setTestInput(entry.performance?.test_results?.join(", ") || "68, 72")
    setQuizInput(entry.performance?.quiz_grades?.join(", ") || "70, 74, 72")
    setAttendanceInput(String(entry.performance?.attendance_percentage ?? 80))
    setLmsInput(String(entry.performance?.lms_engagement_score ?? 75))
    setFormError(null)
    setEntryMode("single")
    setActiveStep("record")
  }

  const handleStudentSelect = (studentIdValue: string) => {
    setEditingStudentId(studentIdValue)
    const found = cohort.find(
      (c) => String(c.student.student_id) === studentIdValue
    )
    if (found?.performance) {
      setAssignmentInput(found.performance.assignment_scores.join(", "))
      setTestInput(found.performance.test_results.join(", "))
      setQuizInput(found.performance.quiz_grades.join(", "))
      setAttendanceInput(String(found.performance.attendance_percentage))
      setLmsInput(String(found.performance.lms_engagement_score))
    }
  }

  const handleSavePerformance = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError(null)
    setSavingScore(true)
    try {
      const res = await fetch("/api/performance/data", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: Number(editingStudentId),
          assignment_scores: assignmentInput,
          test_results: testInput,
          quiz_grades: quizInput,
          attendance_percentage: Number(attendanceInput),
          lms_engagement_score: Number(lmsInput),
        }),
      })
      const payload = await res.json()
      if (!res.ok) {
        setFormError(payload.error || "Failed to save assessment scores")
        return
      }
      await fetchAll()
      const studentObj = cohort.find(
        (c) => c.student.student_id === Number(editingStudentId)
      )?.student
      setBannerNotice(
        `Saved assessment record for ${
          studentObj?.name || `Student #${editingStudentId}`
        } — Forecast updated to ${Number(
          payload.prediction?.predicted_score ?? 0
        ).toFixed(1)}% (${payload.prediction?.risk_category?.replace("_", " ")})`
      )
      setActiveStep("triage")
    } catch (err) {
      setFormError((err as Error).message)
    } finally {
      setSavingScore(false)
    }
  }

  const handleCsvBatchImport = async () => {
    setFormError(null)
    setImportingCsv(true)
    try {
      const lines = csvText
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
      if (lines.length < 2) {
        setFormError("CSV must include a header row and at least one data row.")
        return
      }

      const records = lines.slice(1).map((line) => {
        // Parse quoted comma-separated score arrays safely
        const cols: string[] = []
        let current = ""
        let inQuotes = false
        for (const ch of line) {
          if (ch === '"') inQuotes = !inQuotes
          else if (ch === "," && !inQuotes) {
            cols.push(current.trim())
            current = ""
          } else {
            current += ch
          }
        }
        cols.push(current.trim())
        return {
          student_id: Number(cols[0]),
          attendance_percentage: Number(cols[1]),
          lms_engagement_score: Number(cols[2]),
          assignment_scores: cols[3] || "70,70",
          test_results: cols[4] || "70,70",
          quiz_grades: cols[5] || "70,70",
        }
      })

      const res = await fetch("/api/performance/data", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ records }),
      })
      const payload = await res.json()
      if (!res.ok) {
        setFormError(payload.error || "CSV import failed.")
        return
      }
      await fetchAll()
      setBannerNotice(
        `Imported ${payload.imported_count} student records from CSV and recomputed predictions.`
      )
      setActiveStep("roster")
    } catch (err) {
      setFormError((err as Error).message)
    } finally {
      setImportingCsv(false)
    }
  }

  const handleLogIntervention = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!interventionTarget) return
    setInterventionError(null)
    setSavingIntervention(true)
    try {
      const res = await fetch("/api/interventions", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: interventionTarget.student.student_id,
          action_type: interventionType,
          status: "IN_PROGRESS",
          note: interventionNote,
        }),
      })
      const payload = await res.json()
      if (!res.ok) {
        setInterventionError(payload.error || "Failed to log intervention.")
        return
      }
      await fetchAll()
      setBannerNotice(
        `Logged ${interventionType.replace(/_/g, " ")} for ${
          interventionTarget.student.name
        }.`
      )
      setInterventionTarget(null)
      setInterventionNote("")
    } catch {
      setInterventionError("Network error while logging intervention.")
    } finally {
      setSavingIntervention(false)
    }
  }

  const handleResolveIntervention = async (id: number) => {
    await fetch("/api/interventions", {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ intervention_id: id, status: "RESOLVED" }),
    })
    await fetchAll()
    setBannerNotice("Intervention marked as Resolved.")
  }

  const toggleSort = (field: SortField) => {
    if (sortField === field) setSortAsc((prev) => !prev)
    else {
      setSortField(field)
      setSortAsc(field !== "name")
    }
  }

  const priorityQueue = useMemo(
    () =>
      cohort
        .filter(
          (c) =>
            c.prediction?.risk_category === "AT_RISK" ||
            c.prediction?.risk_category === "WARNING"
        )
        .sort(
          (a, b) =>
            (a.prediction?.predicted_score ?? 0) -
            (b.prediction?.predicted_score ?? 0)
        ),
    [cohort]
  )

  const filteredCohort = useMemo(() => {
    const filtered = cohort.filter((entry) => {
      if (
        riskFilter !== "ALL" &&
        entry.prediction?.risk_category !== riskFilter
      ) {
        return false
      }
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase()
        return (
          entry.student.name.toLowerCase().includes(q) ||
          entry.student.matric_number.toLowerCase().includes(q) ||
          entry.student.department.toLowerCase().includes(q)
        )
      }
      return true
    })

    return [...filtered].sort((a, b) => {
      let cmp = 0
      if (sortField === "score") {
        cmp =
          (a.prediction?.predicted_score ?? 0) -
          (b.prediction?.predicted_score ?? 0)
      } else if (sortField === "attendance") {
        cmp =
          (a.performance?.attendance_percentage ?? 0) -
          (b.performance?.attendance_percentage ?? 0)
      } else {
        cmp = a.student.name.localeCompare(b.student.name)
      }
      return sortAsc ? cmp : -cmp
    })
  }, [cohort, riskFilter, searchQuery, sortField, sortAsc])

  // Live Preview calculation for Step 3 Single Student form
  const liveAssign = parseScoresList(assignmentInput)
  const liveTests = parseScoresList(testInput)
  const liveQuizzes = parseScoresList(quizInput)
  const liveAssignAvg = avg(liveAssign)
  const liveTestAvg = avg(liveTests)
  const liveQuizAvg = avg(liveQuizzes)
  const liveCaAvg = Number(
    ((liveAssignAvg + liveTestAvg + liveQuizAvg) / 3).toFixed(1)
  )
  const liveAtt = Math.max(0, Math.min(100, Number(attendanceInput) || 0))
  const liveLms = Math.max(0, Math.min(100, Number(lmsInput) || 0))
  const editingStudentObj = cohort.find(
    (c) => String(c.student.student_id) === editingStudentId
  )
  const liveSponsor = editingStudentObj?.performance?.sponsor_support_score ?? 75
  const liveProjectedScore = Math.max(
    0,
    Math.min(
      100,
      Number(
        (
          liveAtt * FEATURE_WEIGHTS.attendance +
          liveAssignAvg * FEATURE_WEIGHTS.assignmentAvg +
          liveTestAvg * FEATURE_WEIGHTS.testAvg +
          liveLms * FEATURE_WEIGHTS.lmsEngagement +
          liveQuizAvg * FEATURE_WEIGHTS.quizAvg +
          liveSponsor * FEATURE_WEIGHTS.sponsorSupport
        ).toFixed(1)
      )
    )
  )
  const liveProjectedRisk: RiskCategory =
    liveProjectedScore < RISK_THRESHOLDS.AT_RISK_MAX
      ? "AT_RISK"
      : liveProjectedScore < RISK_THRESHOLDS.WARNING_MAX
      ? "WARNING"
      : "GOOD_STANDING"
  const liveNuc = computeNucGradeInfo(liveProjectedScore, liveCaAvg)

  const primaryModel = models[0]

  const flowSteps = [
    {
      id: "triage",
      stepNumber: 1,
      label: "Priority Triage",
      description: "Flagged students & advisor outreach",
      badge: priorityQueue.length,
    },
    {
      id: "roster",
      stepNumber: 2,
      label: "Cohort Roster",
      description: "Search, filter & sort all students",
      badge: cohort.length,
    },
    {
      id: "record",
      stepNumber: 3,
      label: "Record Scores & CSV",
      description: "Update CA scores or batch import",
    },
  ]

  if (cohortLoading && modelsLoading) {
    return (
      <main
        className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6"
        aria-busy="true"
        aria-label="Loading instructor dashboard"
      >
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-80 w-full" />
      </main>
    )
  }

  return (
    <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="size-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
            <Users className="size-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 text-balance">
              Instructor &amp; Advisor Workspace
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              {summary?.total_students ?? cohort.length} students ·{" "}
              <span className="text-rose-700 dark:text-rose-400 font-medium">
                {summary?.at_risk_count ?? 0} At Risk
              </span>{" "}
              ·{" "}
              <span className="text-amber-700 dark:text-amber-400 font-medium">
                {summary?.warning_count ?? 0} Warning
              </span>{" "}
              · Active:{" "}
              {primaryModel?.model_type || "Extra Tree Classifier"} (
              {formatAccuracy(primaryModel?.accuracy ?? 0.995)})
            </p>
          </div>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 self-start sm:self-auto"
        >
          <BarChart3 className="size-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <span>Model Analytics</span>
          <ArrowRight className="size-3" aria-hidden="true" />
        </Link>
      </div>

      {/* 3-Step Advisor Flow Bar */}
      <StepFlowBar
        steps={flowSteps}
        activeStepId={activeStep}
        onSelectStep={(id) => setActiveStep(id as InstructorStep)}
      />

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-sm text-rose-800 dark:text-rose-300"
        >
          {error}
        </div>
      )}

      {bannerNotice && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-sm text-emerald-900 dark:text-emerald-200 tabular-nums flex items-center gap-2"
        >
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          <span>{bannerNotice}</span>
        </div>
      )}

      {/* STEP 1: Priority Triage & Closed-Loop Advisor Interventions */}
      {activeStep === "triage" && (
        <div className="space-y-5">
          <Card className="p-5">
            <CohortRiskBar
              goodStanding={summary?.good_standing_count ?? 0}
              warning={summary?.warning_count ?? 0}
              atRisk={summary?.at_risk_count ?? 0}
              activeFilter={riskFilter}
              onSelectFilter={(f) => {
                setRiskFilter(f)
                setActiveStep("roster")
              }}
            />
          </Card>

          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Students Requiring Academic Follow-Up ({priorityQueue.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Prioritized from highest risk upward. Log an advising action to close the loop.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setActiveStep("roster")}
            >
              <span>View Full Roster</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {priorityQueue.map((entry) => {
              const s = entry.student
              const p = entry.performance
              const r = entry.prediction
              const driver = getPrimaryRiskDriver(entry)
              const caAvg = Number(
                (
                  (avg(p?.assignment_scores) +
                    avg(p?.test_results) +
                    avg(p?.quiz_grades)) /
                  3
                ).toFixed(1)
              )
              const nuc = computeNucGradeInfo(r?.predicted_score ?? 0, caAvg)
              const latestIntervention = interventions.find(
                (i) => i.student_id === s.student_id
              )

              return (
                <Card
                  key={s.student_id}
                  className="p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="size-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center justify-center shrink-0">
                          {getInitials(s.name)}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                            {s.name}
                          </h3>
                          <p className="text-xs text-slate-500 font-mono truncate">
                            {s.matric_number} · {s.year_level.replace("_", " ")}
                          </p>
                        </div>
                      </div>
                      <RiskBadge category={r?.risk_category} />
                    </div>

                    <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3 text-xs tabular-nums">
                      <div>
                        <span className="text-slate-500 block text-[11px]">
                          Forecast
                        </span>
                        <span className="font-bold text-slate-900 dark:text-slate-50">
                          {(r?.predicted_score ?? 0).toFixed(1)}% ({nuc.letter})
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[11px]">
                          CA / 30
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {nuc.caOutOf30.toFixed(1)} / 30
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[11px]">
                          Primary Driver
                        </span>
                        <span
                          className={`font-medium truncate block ${
                            driver.tone === "risk"
                              ? "text-rose-700 dark:text-rose-400"
                              : "text-amber-700 dark:text-amber-400"
                          }`}
                        >
                          {driver.label}
                        </span>
                      </div>
                    </div>

                    {/* Closed-Loop Intervention Status */}
                    {latestIntervention ? (
                      <div className="rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2.5 text-xs space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {latestIntervention.action_type.replace(/_/g, " ")}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                              latestIntervention.status === "RESOLVED"
                                ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                                : "bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                            }`}
                          >
                            {latestIntervention.status.replace("_", " ")}
                          </span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 line-clamp-2">
                          {latestIntervention.note}
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                        No advising outreach logged yet.
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => {
                          setInterventionTarget(entry)
                          setInterventionError(null)
                          setInterventionNote("")
                        }}
                      >
                        <MessageSquarePlus
                          className="size-3.5"
                          aria-hidden="true"
                        />
                        <span>Log Intervention</span>
                      </Button>

                      {latestIntervention &&
                        latestIntervention.status !== "RESOLVED" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              handleResolveIntervention(
                                latestIntervention.intervention_id
                              )
                            }
                          >
                            <CheckCircle2
                              className="size-3.5"
                              aria-hidden="true"
                            />
                            <span>Resolve</span>
                          </Button>
                        )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setInspectingEntry(entry)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400"
                    >
                      <Eye className="size-3.5" aria-hidden="true" />
                      <span>Details</span>
                    </button>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {/* STEP 2: Full Cohort Roster */}
      {activeStep === "roster" && (
        <Card className="p-0 overflow-hidden">
          <div className="p-4 sm:px-6 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Full Undergraduate Cohort Roster
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Showing {filteredCohort.length} of {cohort.length} students
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <label htmlFor="cohort-search" className="sr-only">
                  Search students
                </label>
                <Search
                  className="size-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <Input
                  id="cohort-search"
                  type="search"
                  placeholder="Search name or matric…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-52 h-9 pl-8 text-xs"
                />
              </div>

              <div
                className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1"
                role="group"
                aria-label="Filter by academic risk tier"
              >
                {(
                  [
                    { id: "ALL", label: "All" },
                    { id: "AT_RISK", label: "At Risk" },
                    { id: "WARNING", label: "Warning" },
                    { id: "GOOD_STANDING", label: "Good Standing" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={riskFilter === tab.id}
                    onClick={() => setRiskFilter(tab.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors duration-150 ${
                      riskFilter === tab.id
                        ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-2xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredCohort.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                No student records match the current filter.
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setRiskFilter("ALL")
                  setSearchQuery("")
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <>
              {/* Mobile Cards */}
              <div className="divide-y divide-slate-200 dark:divide-slate-800 md:hidden">
                {filteredCohort.map((entry) => {
                  const s = entry.student
                  const p = entry.performance
                  const r = entry.prediction
                  return (
                    <div key={s.student_id} className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {s.name}
                          </p>
                          <p className="text-xs text-slate-500 font-mono">
                            {s.matric_number} · Att:{" "}
                            {(p?.attendance_percentage ?? 0).toFixed(1)}% ·
                            Forecast: {(r?.predicted_score ?? 0).toFixed(1)}%
                          </p>
                        </div>
                        <RiskBadge category={r?.risk_category} />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => jumpToEditStudent(entry)}
                        >
                          Edit Scores
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => setInspectingEntry(entry)}
                        >
                          Details
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-sm tabular-nums">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium">
                        <button
                          type="button"
                          onClick={() => toggleSort("name")}
                          className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100"
                        >
                          <span>Student &amp; Matric No.</span>
                          <ArrowUpDown className="size-3" aria-hidden="true" />
                        </button>
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        <button
                          type="button"
                          onClick={() => toggleSort("attendance")}
                          className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100"
                        >
                          <span>Attendance</span>
                          <ArrowUpDown className="size-3" aria-hidden="true" />
                        </button>
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        CA Averages (A / T / Q)
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Primary Driver
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        <button
                          type="button"
                          onClick={() => toggleSort("score")}
                          className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100"
                        >
                          <span>Forecast (GP)</span>
                          <ArrowUpDown className="size-3" aria-hidden="true" />
                        </button>
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Standing
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 font-medium text-right"
                      >
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {filteredCohort.map((entry) => {
                      const s = entry.student
                      const p = entry.performance
                      const r = entry.prediction
                      const assignAvg = avg(p?.assignment_scores)
                      const testAvg = avg(p?.test_results)
                      const quizAvg = avg(p?.quiz_grades)
                      const caAvg = Number(
                        ((assignAvg + testAvg + quizAvg) / 3).toFixed(1)
                      )
                      const nuc = computeNucGradeInfo(
                        r?.predicted_score ?? 0,
                        caAvg
                      )
                      const att = p?.attendance_percentage ?? 0
                      const driver = getPrimaryRiskDriver(entry)

                      const attColor =
                        att < 50
                          ? "text-rose-700 dark:text-rose-400"
                          : att < 75
                          ? "text-amber-700 dark:text-amber-400"
                          : "text-slate-900 dark:text-slate-100"

                      const driverPill =
                        driver.tone === "risk"
                          ? "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800"
                          : driver.tone === "warn"
                          ? "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800"
                          : "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700"

                      return (
                        <tr
                          key={s.student_id}
                          className="hover:bg-slate-50/90 dark:hover:bg-slate-800/40"
                        >
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-3">
                              <div className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center justify-center shrink-0">
                                {getInitials(s.name)}
                              </div>
                              <div className="min-w-0">
                                <div className="font-medium text-slate-900 dark:text-slate-100 truncate">
                                  {s.name}
                                </div>
                                <div className="text-xs text-slate-500 font-mono">
                                  {s.matric_number} · {s.department}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="px-4 py-3.5">
                            <span className={`font-semibold ${attColor}`}>
                              {att.toFixed(1)}%
                            </span>
                          </td>

                          <td className="px-4 py-3.5 whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5 text-xs">
                              <span className="rounded-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-slate-700 dark:text-slate-300">
                                A {assignAvg.toFixed(1)}
                              </span>
                              <span className="rounded-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-slate-700 dark:text-slate-300">
                                T {testAvg.toFixed(1)}
                              </span>
                              <span className="rounded-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-slate-700 dark:text-slate-300">
                                Q {quizAvg.toFixed(1)}
                              </span>
                            </div>
                          </td>

                          <td className="px-4 py-3.5">
                            <span
                              className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${driverPill}`}
                            >
                              {driver.label}
                            </span>
                          </td>

                          <td className="px-4 py-3.5 whitespace-nowrap">
                            <span className="font-bold text-slate-900 dark:text-slate-100">
                              {(r?.predicted_score ?? 0).toFixed(1)}%
                            </span>
                            <span className="block text-[11px] font-mono text-slate-500">
                              Grade {nuc.letter} · {nuc.gradePoint.toFixed(1)} GP
                            </span>
                          </td>

                          <td className="px-4 py-3.5">
                            <RiskBadge category={r?.risk_category} />
                          </td>

                          <td className="px-4 py-3.5 text-right whitespace-nowrap">
                            <div className="inline-flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => jumpToEditStudent(entry)}
                                className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/60"
                              >
                                <Edit3 className="size-3.5" aria-hidden="true" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setInspectingEntry(entry)}
                                className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                              >
                                <Eye className="size-3.5" aria-hidden="true" />
                                <span>Details</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </Card>
      )}

      {/* STEP 3: Guided Single Score Entry & CSV Batch Import (FR-02 & FR-03) */}
      {activeStep === "record" && (
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-pressed={entryMode === "single"}
              onClick={() => {
                setEntryMode("single")
                setFormError(null)
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                entryMode === "single"
                  ? "bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950"
                  : "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
              }`}
            >
              <ClipboardCheck className="size-4" aria-hidden="true" />
              <span>Single Student Entry</span>
            </button>
            <button
              type="button"
              aria-pressed={entryMode === "csv"}
              onClick={() => {
                setEntryMode("csv")
                setFormError(null)
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                entryMode === "csv"
                  ? "bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950"
                  : "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
              }`}
            >
              <FileSpreadsheet className="size-4" aria-hidden="true" />
              <span>CSV Batch Import</span>
            </button>
          </div>

          {entryMode === "single" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <Card className="lg:col-span-7 p-6">
                <form onSubmit={handleSavePerformance} className="space-y-4">
                  <div>
                    <label
                      htmlFor="step-student-select"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
                    >
                      1. Select Undergraduate Student
                    </label>
                    <Select
                      id="step-student-select"
                      value={editingStudentId}
                      onValueChange={handleStudentSelect}
                      options={cohort.map((c) => ({
                        value: String(c.student.student_id),
                        label: `${c.student.name} (${c.student.matric_number})`,
                      }))}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="step-attendance"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
                      >
                        2. Attendance Percentage (0–100%)
                      </label>
                      <Input
                        id="step-attendance"
                        type="number"
                        step="0.5"
                        min="0"
                        max="100"
                        required
                        value={attendanceInput}
                        onChange={(e) => setAttendanceInput(e.target.value)}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="step-lms"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
                      >
                        LMS Engagement Score (0–100)
                      </label>
                      <Input
                        id="step-lms"
                        type="number"
                        step="0.5"
                        min="0"
                        max="100"
                        required
                        value={lmsInput}
                        onChange={(e) => setLmsInput(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <label
                        htmlFor="step-assignments"
                        className="text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        3. Assignment Scores (comma-separated)
                      </label>
                      <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                        Avg: {liveAssignAvg.toFixed(1)}%
                      </span>
                    </div>
                    <Input
                      id="step-assignments"
                      type="text"
                      required
                      value={assignmentInput}
                      onChange={(e) => setAssignmentInput(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <label
                          htmlFor="step-tests"
                          className="text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          Mid-Semester Tests
                        </label>
                        <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                          Avg: {liveTestAvg.toFixed(1)}%
                        </span>
                      </div>
                      <Input
                        id="step-tests"
                        type="text"
                        required
                        value={testInput}
                        onChange={(e) => setTestInput(e.target.value)}
                      />
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <label
                          htmlFor="step-quizzes"
                          className="text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          Quiz Grades
                        </label>
                        <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                          Avg: {liveQuizAvg.toFixed(1)}%
                        </span>
                      </div>
                      <Input
                        id="step-quizzes"
                        type="text"
                        required
                        value={quizInput}
                        onChange={(e) => setQuizInput(e.target.value)}
                      />
                    </div>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={savingScore}
                    >
                      {savingScore
                        ? "Saving & Recomputing…"
                        : "Save & Update Forecast"}
                    </Button>
                  </div>
                </form>
              </Card>

              {/* Right Column: Real-Time NUC 30/70 & Standing Impact Preview */}
              <Card className="lg:col-span-5 p-6 space-y-5 bg-slate-50 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Live Forecast Impact Preview
                  </h3>
                  <RiskBadge category={liveProjectedRisk} />
                </div>

                <div className="flex justify-center">
                  <ScoreGauge
                    score={liveProjectedScore}
                    riskCategory={liveProjectedRisk}
                    size={168}
                    label="Projected Score"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs tabular-nums">
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3">
                    <span className="text-slate-500 block">NUC CA Score</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                      {liveNuc.caOutOf30.toFixed(1)} / 30.0
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3">
                    <span className="text-slate-500 block">Projected Grade</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                      {liveNuc.letter} ({liveNuc.gradePoint.toFixed(1)} GP)
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          ) : (
            /* CSV Batch Import Flow */
            <Card className="p-6 space-y-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  CSV Batch Assessment Import
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 text-pretty">
                  Paste CSV rows exported from your departmental grading sheet to update multiple students and recompute risk predictions in one batch.
                </p>
              </div>

              <div>
                <label
                  htmlFor="csv-batch-input"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
                >
                  CSV Payload (student_id, attendance_percentage, lms_engagement_score, assignment_scores, test_results, quiz_grades)
                </label>
                <textarea
                  id="csv-batch-input"
                  rows={6}
                  value={csvText}
                  onChange={(e) => setCsvText(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 text-xs font-mono text-slate-900 dark:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-rose-600 dark:text-rose-400"
                >
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-between pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCsvText(SAMPLE_CSV)}
                >
                  Load Sample CSV
                </Button>
                <Button
                  variant="primary"
                  disabled={importingCsv}
                  onClick={handleCsvBatchImport}
                >
                  <Upload className="size-4" aria-hidden="true" />
                  <span>
                    {importingCsv
                      ? "Importing Records…"
                      : "Import CSV & Recompute"}
                  </span>
                </Button>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* Modal 1: Log Closed-Loop Advisor Intervention */}
      <Modal
        open={Boolean(interventionTarget)}
        onClose={() => setInterventionTarget(null)}
        title={
          interventionTarget
            ? `Log Advising Action — ${interventionTarget.student.name}`
            : "Log Advising Action"
        }
        description="Record an intervention or referral to close the loop on this student's early-warning flag."
      >
        <form onSubmit={handleLogIntervention} className="space-y-4">
          <div>
            <label
              htmlFor="intervention-type"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
            >
              Intervention Action Type
            </label>
            <Select
              id="intervention-type"
              value={interventionType}
              onValueChange={(v) =>
                setInterventionType(v as InterventionActionType)
              }
              options={[
                {
                  value: "ADVISING_SESSION",
                  label: "Scheduled 1-on-1 Advising Session",
                },
                {
                  value: "PEER_TUTORING",
                  label: "Referred to Departmental Peer Tutoring",
                },
                {
                  value: "ATTENDANCE_WARNING",
                  label: "Issued Formal Attendance Warning",
                },
                {
                  value: "COURSEWORK_EXTENSION",
                  label: "Structured Coursework Catch-Up Plan",
                },
                {
                  value: "COUNSELING_REFERRAL",
                  label: "Referred to Student Counseling / Support",
                },
              ]}
            />
          </div>

          <div>
            <label
              htmlFor="intervention-note"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
            >
              Advisor Note &amp; Follow-Up Plan
            </label>
            <textarea
              id="intervention-note"
              rows={3}
              required
              placeholder="e.g. Met with student regarding 38.5% attendance; enrolled in Thursday CSC tutorial group."
              value={interventionNote}
              onChange={(e) => setInterventionNote(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            />
          </div>

          {interventionError && (
            <p
              role="alert"
              className="text-xs font-medium text-rose-600 dark:text-rose-400"
            >
              {interventionError}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
            <Button
              type="button"
              variant="outline"
              onClick={() => setInterventionTarget(null)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={savingIntervention}
            >
              {savingIntervention ? "Saving…" : "Save Intervention"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: Right-Anchored Diagnostic Student Details Sheet */}
      <Modal
        open={Boolean(inspectingEntry)}
        onClose={() => setInspectingEntry(null)}
        variant="sheet"
        title={inspectingEntry ? inspectingEntry.student.name : "Student Details"}
        description={
          inspectingEntry
            ? `${inspectingEntry.student.matric_number} · ${inspectingEntry.student.department} · ${inspectingEntry.student.year_level.replace(
                "_",
                " "
              )}`
            : undefined
        }
      >
        {inspectingEntry && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-5 flex flex-col sm:flex-row items-center gap-6">
              <ScoreGauge
                score={inspectingEntry.prediction?.predicted_score ?? 0}
                lower={inspectingEntry.prediction?.confidence_interval_lower}
                upper={inspectingEntry.prediction?.confidence_interval_upper}
                riskCategory={inspectingEntry.prediction?.risk_category}
                size={156}
              />

              <div className="flex-1 w-full space-y-3 tabular-nums">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">
                    Current Standing
                  </span>
                  <RiskBadge
                    category={inspectingEntry.prediction?.risk_category}
                  />
                </div>

                {inspectingEntry.prediction && (
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-emerald-700 dark:text-emerald-400">
                        Good Standing
                      </span>
                      <span className="font-semibold">
                        {(
                          inspectingEntry.prediction.prediction_probability
                            .GOOD_STANDING * 100
                        ).toFixed(1)}
                        %
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-amber-700 dark:text-amber-400">
                        Warning
                      </span>
                      <span className="font-semibold">
                        {(
                          inspectingEntry.prediction.prediction_probability
                            .WARNING * 100
                        ).toFixed(1)}
                        %
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-rose-700 dark:text-rose-400">
                        At Risk
                      </span>
                      <span className="font-semibold">
                        {(
                          inspectingEntry.prediction.prediction_probability
                            .AT_RISK * 100
                        ).toFixed(1)}
                        %
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Assignments (Avg{" "}
                  {avg(inspectingEntry.performance?.assignment_scores).toFixed(1)}
                  %)
                </p>
                <AssessmentSparkline
                  scores={inspectingEntry.performance?.assignment_scores || []}
                  prefix="A"
                  label="Assignments"
                />
              </div>

              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Tests (Avg{" "}
                  {avg(inspectingEntry.performance?.test_results).toFixed(1)}%)
                </p>
                <AssessmentSparkline
                  scores={inspectingEntry.performance?.test_results || []}
                  prefix="T"
                  label="Tests"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <Target
                  className="size-4 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
                Recommended Advisor Interventions
              </h3>
              <div className="space-y-2">
                {inspectingEntry.prediction?.recommendations.map((rec, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 text-xs space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {rec.area}
                      </span>
                      <span className="text-[11px] text-slate-500 tabular-nums">
                        {rec.current_metric} → {rec.target_metric}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-pretty">
                      {rec.action}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-200 dark:border-slate-800">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const target = inspectingEntry
                  setInspectingEntry(null)
                  jumpToEditStudent(target)
                }}
              >
                <Edit3 className="size-3.5" aria-hidden="true" />
                <span>Edit Scores</span>
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const target = inspectingEntry
                  setInspectingEntry(null)
                  setInterventionTarget(target)
                }}
              >
                <MessageSquarePlus className="size-3.5" aria-hidden="true" />
                <span>Log Intervention</span>
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </main>
  )
}

export default function InstructorPage() {
  return (
    <AuthGate
      allowedRoles={["INSTRUCTOR", "ADVISOR", "ADMIN"]}
      pageTitle="Instructor & Advisor Workspace"
    >
      <InstructorPortalContent />
    </AuthGate>
  )
}
