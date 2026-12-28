"use client"

import Link from "next/link"
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  LogIn,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { useAuth } from "@/src/context/auth-context"

const WORKFLOW_STEPS = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Continuous Assessment Telemetry",
    description:
      "Integrates lecture attendance, assignment averages, quiz grades, mid-semester test results, and LMS portal engagement into a unified academic profile.",
  },
  {
    step: "02",
    icon: BarChart3,
    title: "Ensemble ML Risk Forecasting",
    description:
      "Evaluates student records using Extra Tree Classifier, Random Forest, and Logistic Regression to forecast semester standing with 95% confidence intervals.",
  },
  {
    step: "03",
    icon: BookOpenCheck,
    title: "Proactive Academic Advising",
    description:
      "Flags struggling undergraduates early in the semester and delivers tailored study plans to students alongside prioritized triage tools for faculty advisors.",
  },
]

export default function Home() {
  const { user } = useAuth()

  return (
    <main className="flex-1">
      {/* Editorial 2-Column Institutional Hero */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 text-xs font-medium text-emerald-800 dark:text-emerald-300 mb-6">
                <GraduationCap className="size-3.5" aria-hidden="true" />
                <span>
                  Department of Computer Science · Northwest University Kano
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-slate-50 text-balance leading-tight">
                AI Web-Based Student Performance Prediction System
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 text-pretty max-w-2xl">
                An institutional learning analytics platform enabling early identification of academically at-risk undergraduates and data-driven study recommendations across Northwest University Kano.
              </p>

              {/* Session-Aware Primary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {!user && (
                  <>
                    <Link
                      href="/login"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950"
                    >
                      <LogIn className="size-4" aria-hidden="true" />
                      <span>Sign In to Academic Portal</span>
                    </Link>
                    <Link
                      href="/register"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 shadow-2xs transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <UserPlus className="size-4" aria-hidden="true" />
                      <span>Register Student Profile</span>
                    </Link>
                  </>
                )}

                {user?.role === "STUDENT" && (
                  <Link
                    href="/student"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors duration-150"
                  >
                    <GraduationCap className="size-4" aria-hidden="true" />
                    <span>Open My Performance Portal</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                )}

                {user && user.role !== "STUDENT" && (
                  <>
                    <Link
                      href="/instructor"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors duration-150"
                    >
                      <Users className="size-4" aria-hidden="true" />
                      <span>Open Instructor Dashboard</span>
                    </Link>
                    <Link
                      href="/dashboard"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 shadow-2xs transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <BarChart3 className="size-4" aria-hidden="true" />
                      <span>View Model Analytics</span>
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Right Column: Anonymized 3-Tier NUC Early Warning Framework Preview */}
            <Card className="lg:col-span-5 p-6 space-y-5 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800">
              <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    NUC-Aligned Early Warning Tiers
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Standardized 0–100% undergraduate standing framework
                  </p>
                </div>
                <span className="shrink-0 rounded-md bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 px-2 py-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 tabular-nums">
                  3-Tier Model
                </span>
              </div>

              <div className="space-y-3 text-xs tabular-nums">
                <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/80 dark:bg-emerald-950/30 p-3 space-y-1">
                  <div className="flex items-center justify-between font-semibold text-emerald-800 dark:text-emerald-300">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="size-3.5" aria-hidden="true" />
                      Good Standing (60.0% – 100.0%)
                    </span>
                    <span className="font-mono text-[11px]">B / A Band</span>
                  </div>
                  <p className="text-emerald-900/75 dark:text-emerald-200/80 text-pretty">
                    On track for degree progression; eligible for peer mentorship and research electives.
                  </p>
                </div>

                <div className="rounded-lg border border-amber-200 dark:border-amber-900/70 bg-amber-50/80 dark:bg-amber-950/30 p-3 space-y-1">
                  <div className="flex items-center justify-between font-semibold text-amber-800 dark:text-amber-300">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="size-3.5" aria-hidden="true" />
                      Academic Warning (40.0% – 59.9%)
                    </span>
                    <span className="font-mono text-[11px]">D / C Band</span>
                  </div>
                  <p className="text-amber-900/75 dark:text-amber-200/80 text-pretty">
                    Early drift detected; targeted coursework revision and bi-weekly advisor check-ins.
                  </p>
                </div>

                <div className="rounded-lg border border-rose-200 dark:border-rose-900/70 bg-rose-50/80 dark:bg-rose-950/30 p-3 space-y-1">
                  <div className="flex items-center justify-between font-semibold text-rose-800 dark:text-rose-300">
                    <span className="inline-flex items-center gap-1.5">
                      <AlertTriangle className="size-3.5" aria-hidden="true" />
                      At Risk (&lt; 40.0%)
                    </span>
                    <span className="font-mono text-[11px]">Fail Risk</span>
                  </div>
                  <p className="text-rose-900/75 dark:text-rose-200/80 text-pretty">
                    High failure probability; triggers automated faculty alert and mandatory remedial support.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                <span>Primary Predictor: Lecture Attendance</span>
                <span>240-Record Historical Benchmark</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* How NWU Predict Works — 3-Step Academic Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 text-balance">
            How the Prediction Pipeline Works
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 text-pretty">
            Designed for academic transparency, role-based privacy, and timely student support without exposing private institutional records publicly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WORKFLOW_STEPS.map((item) => {
            const Icon = item.icon
            return (
              <Card key={item.step} className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="size-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/70 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-400 dark:text-slate-500 tabular-nums">
                    STEP {item.step}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 text-balance">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 text-pretty">
                    {item.description}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Role Entry Banner */}
        <Card className="p-6 sm:p-8 bg-white dark:bg-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 text-balance">
              Role-Scoped Access for Students &amp; Faculty
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 text-pretty">
              Students view strictly their own forecast and study plan. Instructors and academic advisors manage cohort risk triage, score updates, and model evaluation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href={user ? (user.role === "STUDENT" ? "/student" : "/instructor") : "/login"}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors duration-150"
            >
              <span>{user ? "Continue to My Portal" : "Sign In"}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Card>
      </section>
    </main>
  )
}
