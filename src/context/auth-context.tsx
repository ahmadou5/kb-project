"use client"

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ArrowRight,
  GraduationCap,
  Lock,
  LogIn,
  ShieldAlert,
  UserCheck,
} from "lucide-react"
import { Button, Card, Skeleton } from "@/components/ui"
import { DEMO_ACCOUNTS } from "@/src/constants"
import type { UserRole } from "@/prisma"
import type { SessionUser } from "@/app/api/auth/session/route"

interface AuthContextValue {
  user: SessionUser | null
  loading: boolean
  login: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string; user?: SessionUser }>
  quickDemoLogin: (
    accountKey: "STUDENT" | "INSTRUCTOR" | "ADMIN"
  ) => Promise<SessionUser | null>
  logout: () => Promise<void>
  refreshSession: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [loading, setLoading] = useState(true)

  const refreshSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session", { credentials: "include" })
      if (!res.ok) {
        setUser(null)
        return
      }
      const data = await res.json()
      setUser(data.user || null)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshSession()
  }, [refreshSession])

  const login = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch("/api/auth/session", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      const payload = await res.json()
      if (!res.ok) {
        return {
          ok: false,
          error: payload.error || "Invalid institutional email or password.",
        }
      }
      setUser(payload.user)
      return { ok: true, user: payload.user }
    } catch {
      return { ok: false, error: "Network error while signing in." }
    }
  }, [])

  const quickDemoLogin = useCallback(
    async (accountKey: "STUDENT" | "INSTRUCTOR" | "ADMIN") => {
      const demo = DEMO_ACCOUNTS[accountKey]
      const result = await login(demo.email, demo.password)
      return result.user ?? null
    },
    [login]
  )

  const logout = useCallback(async () => {
    await fetch("/api/auth/session", {
      method: "DELETE",
      credentials: "include",
    })
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        quickDemoLogin,
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider")
  }
  return ctx
}

export interface AuthGateProps {
  allowedRoles: UserRole[]
  pageTitle?: string
  children: React.ReactNode
}

export function AuthGate({
  allowedRoles,
  pageTitle = "Protected Portal",
  children,
}: AuthGateProps) {
  const { user, loading, quickDemoLogin } = useAuth()
  const pathname = usePathname()
  const [signingInRole, setSigningInRole] = useState<string | null>(null)

  if (loading) {
    return (
      <main
        className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10"
        aria-busy="true"
        aria-label="Verifying session authorization"
      >
        <Skeleton className="h-8 w-64 mb-3" />
        <Skeleton className="h-4 w-96 mb-8" />
        <Skeleton className="h-64 w-full" />
      </main>
    )
  }

  // 1. Unauthenticated Gate — Primary Sign-In CTA first, Demo Access demoted below
  if (!user) {
    const handleDemoAccess = async (
      roleKey: "STUDENT" | "INSTRUCTOR" | "ADMIN"
    ) => {
      setSigningInRole(roleKey)
      await quickDemoLogin(roleKey)
      setSigningInRole(null)
    }

    return (
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-lg p-6 sm:p-8 space-y-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
              <Lock className="size-3.5" aria-hidden="true" />
              Authentication Required
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50 text-balance">
              Sign In to Access {pageTitle}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 text-pretty">
              Academic records and prediction diagnostics are restricted to authenticated Northwest University Kano students and faculty.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link
              href={`/login?callbackUrl=${encodeURIComponent(pathname)}`}
              className="w-full sm:w-auto inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 px-5 py-2 text-sm font-medium text-white shadow-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              <LogIn className="size-4" aria-hidden="true" />
              <span>Sign In with Credentials</span>
            </Link>
            <Link
              href="/register"
              className="w-full sm:w-auto inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-150"
            >
              <span>Register Student Profile</span>
            </Link>
          </div>

          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Evaluator Demo Access (one-click preview):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                disabled={Boolean(signingInRole)}
                onClick={() => handleDemoAccess("INSTRUCTOR")}
                className="flex flex-col justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3 text-left transition-colors duration-150 hover:border-emerald-600 dark:hover:border-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase text-emerald-700 dark:text-emerald-400">
                    <UserCheck className="size-3" aria-hidden="true" />
                    Instructor Demo
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {DEMO_ACCOUNTS.INSTRUCTOR.name}
                  </span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400 truncate">
                    {DEMO_ACCOUNTS.INSTRUCTOR.badge}
                  </span>
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {signingInRole === "INSTRUCTOR" ? "Signing in…" : "Launch"}
                  <ArrowRight className="size-3" aria-hidden="true" />
                </span>
              </button>

              <button
                type="button"
                disabled={Boolean(signingInRole)}
                onClick={() => handleDemoAccess("STUDENT")}
                className="flex flex-col justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3 text-left transition-colors duration-150 hover:border-emerald-600 dark:hover:border-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase text-slate-600 dark:text-slate-300">
                    <GraduationCap className="size-3" aria-hidden="true" />
                    Student Demo
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {DEMO_ACCOUNTS.STUDENT.name}
                  </span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400 truncate">
                    {DEMO_ACCOUNTS.STUDENT.badge}
                  </span>
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {signingInRole === "STUDENT" ? "Signing in…" : "Launch"}
                  <ArrowRight className="size-3" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </Card>
      </main>
    )
  }

  // 2. Role-Specific Route Enforcement
  if (!allowedRoles.includes(user.role)) {
    const isStudent = user.role === "STUDENT"
    const primaryHref = isStudent ? "/student" : "/instructor"
    const primaryLabel = isStudent
      ? "Return to My Student Portal"
      : "Return to Instructor Dashboard"
    const targetSwitchRole = isStudent ? "INSTRUCTOR" : "STUDENT"

    return (
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-lg p-6 sm:p-8 space-y-6 border-rose-200 dark:border-rose-900/60">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-3 py-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
              <ShieldAlert className="size-3.5" aria-hidden="true" />
              Role Access Restricted
            </span>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50 text-balance">
              {isStudent
                ? "Instructor Authorization Required"
                : "Student-Only Academic Portal"}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 text-pretty">
              You are signed in as{" "}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {user.name}
              </span>{" "}
              ({user.role}).{" "}
              {isStudent
                ? `Student accounts do not have permission to access ${pageTitle}.`
                : "This personal portal is scoped exclusively to individual students. Use the Instructor Dashboard to inspect or update any student in your cohort."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={primaryHref}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors duration-150"
            >
              {primaryLabel}
            </Link>
            <Button
              variant="outline"
              onClick={async () => {
                setSigningInRole(targetSwitchRole)
                await quickDemoLogin(targetSwitchRole)
                setSigningInRole(null)
              }}
            >
              {signingInRole === targetSwitchRole
                ? "Switching Session…"
                : `Switch to ${
                    targetSwitchRole === "INSTRUCTOR" ? "Instructor" : "Student"
                  } Demo`}
            </Button>
          </div>
        </Card>
      </main>
    )
  }

  return <>{children}</>
}
