"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  LogIn,
  Mail,
  ShieldCheck,
  UserCheck,
} from "lucide-react"
import { Button, Card, Input, Skeleton } from "@/components/ui"
import { useAuth } from "@/src/context/auth-context"
import { DEMO_ACCOUNTS } from "@/src/constants"

function LoginFormContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get("callbackUrl")

  const { login, user, logout } = useAuth()
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const result = await login(email, password)
      if (!result.ok || !result.user) {
        setError(result.error || "Invalid credentials.")
        return
      }

      if (callbackUrl) {
        router.push(callbackUrl)
      } else if (
        result.user.role === "INSTRUCTOR" ||
        result.user.role === "ADMIN"
      ) {
        router.push("/instructor")
      } else {
        router.push("/student")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleQuickDemo = async (roleKey: "STUDENT" | "INSTRUCTOR") => {
    const account = DEMO_ACCOUNTS[roleKey]
    setEmail(account.email)
    setPassword(account.password)
    setError(null)
    setLoading(true)
    try {
      const result = await login(account.email, account.password)
      if (result.ok) {
        router.push(callbackUrl || account.defaultRedirect)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex-1 grid grid-cols-1 lg:grid-cols-12">
      {/* Left Institutional Panel */}
      <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-slate-100 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-10 xl:p-12">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-1 text-xs font-medium text-emerald-800 dark:text-emerald-400">
            <GraduationCap className="size-3.5" aria-hidden="true" />
            Northwest University Kano
          </div>

          <h2 className="text-2xl xl:text-3xl font-bold text-slate-900 dark:text-slate-50 text-balance">
            Academic Performance Forecasting &amp; Early Advising
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 text-pretty">
            Sign in with your institutional email to access continuous assessment forecasts, personalized study plans, or cohort triage tools.
          </p>

          <ul className="space-y-3 pt-2 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="size-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>NUC-aligned academic standing thresholds (&lt;40%, 40–59%, ≥60%)</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="size-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>Transparent prediction drivers &amp; 95% confidence intervals</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="size-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>Strict role-based isolation between student &amp; faculty portals</span>
            </li>
          </ul>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Faculty of Computing · Department of Computer Science
        </p>
      </aside>

      {/* Right Sign-In Form Panel */}
      <section className="lg:col-span-7 flex items-center justify-center px-4 py-12 bg-slate-50 dark:bg-slate-950">
        <Card className="w-full max-w-md p-6 sm:p-8 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-2.5">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Institutional Sign-In
            </span>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50 text-balance">
              Sign In to NWU Predict
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 text-pretty">
              Enter your Northwest University Kano email and password.
            </p>
          </div>

          {user && (
            <div className="rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 text-xs space-y-2">
              <p className="text-emerald-900 dark:text-emerald-200">
                Currently signed in as{" "}
                <span className="font-semibold">{user.name}</span> ({user.role}).
              </p>
              <div className="flex items-center gap-2">
                <Link
                  href={user.role === "INSTRUCTOR" ? "/instructor" : "/student"}
                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-300 hover:underline"
                >
                  <span>Continue to Portal</span>
                  <ArrowRight className="size-3" aria-hidden="true" />
                </Link>
                <span className="text-slate-300 dark:text-slate-700">|</span>
                <button
                  type="button"
                  onClick={() => logout()}
                  className="text-slate-600 dark:text-slate-400 hover:underline"
                >
                  Sign out
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="login-email"
                className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                <Mail className="size-3.5 text-slate-400" aria-hidden="true" />
                <span>Institutional Email Address</span>
              </label>
              <Input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                placeholder="name@nwu.edu.ng"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "login-error" : undefined}
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                <KeyRound
                  className="size-3.5 text-slate-400"
                  aria-hidden="true"
                />
                <span>Password</span>
              </label>
              <div className="relative">
                <Input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "login-error" : undefined}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="inline-flex size-8 items-center justify-center rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 absolute right-1 top-1/2 -translate-y-1/2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p
                id="login-error"
                role="alert"
                className="text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                {error}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={loading}
            >
              <LogIn className="size-4" aria-hidden="true" />
              <span>{loading ? "Signing in…" : "Sign In"}</span>
            </Button>
          </form>

          {/* Demoted Evaluator Demo Access */}
          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Evaluator Demo Access (one-click preview):
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={loading}
                onClick={() => handleQuickDemo("STUDENT")}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-2.5 text-left text-xs transition-colors duration-150 hover:border-emerald-600 dark:hover:border-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase text-slate-600 dark:text-slate-300">
                  <GraduationCap className="size-3" aria-hidden="true" />
                  Student
                </span>
                <span className="mt-1 font-semibold block text-slate-900 dark:text-slate-100 truncate">
                  {DEMO_ACCOUNTS.STUDENT.name}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                  {DEMO_ACCOUNTS.STUDENT.badge}
                </span>
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={() => handleQuickDemo("INSTRUCTOR")}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-2.5 text-left text-xs transition-colors duration-150 hover:border-emerald-600 dark:hover:border-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase text-emerald-700 dark:text-emerald-400">
                  <UserCheck className="size-3" aria-hidden="true" />
                  Instructor
                </span>
                <span className="mt-1 font-semibold block text-slate-900 dark:text-slate-100 truncate">
                  {DEMO_ACCOUNTS.INSTRUCTOR.name}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                  {DEMO_ACCOUNTS.INSTRUCTOR.badge}
                </span>
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-slate-600 dark:text-slate-400">
            New student without an account?{" "}
            <Link
              href="/register"
              className="font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Register Student Profile
            </Link>
          </p>
        </Card>
      </section>
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <Skeleton className="h-96 w-full max-w-md" />
        </main>
      }
    >
      <LoginFormContent />
    </Suspense>
  )
}
