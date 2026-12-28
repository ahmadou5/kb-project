"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  UserPlus,
} from "lucide-react"
import { Button, Card, Input, Select } from "@/components/ui"
import { useAuth } from "@/src/context/auth-context"
import { DEPARTMENTS, YEAR_LEVEL_OPTIONS } from "@/src/constants"

export default function RegisterPage() {
  const router = useRouter()
  const { refreshSession } = useAuth()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [matricNumber, setMatricNumber] = useState("")
  const [department, setDepartment] = useState<string>(DEPARTMENTS[0].value)
  const [yearLevel, setYearLevel] = useState<string>(YEAR_LEVEL_OPTIONS[3].value)
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          matric_number: matricNumber,
          department,
          year_level: yearLevel,
          role: "STUDENT",
        }),
      })

      const payload = await res.json()
      if (!res.ok) {
        setError(payload.error || "Registration failed")
        return
      }

      await refreshSession()
      router.push("/student")
    } catch {
      setError("Network error while registering student account.")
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
            Undergraduate Enrollment
          </div>

          <h2 className="text-2xl xl:text-3xl font-bold text-slate-900 dark:text-slate-50 text-balance">
            Track Your Academic Standing from Day One
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 text-pretty">
            Creating a student profile connects your matriculation number to personalized semester forecasts, continuous assessment trends, and tailored study plans.
          </p>

          <ul className="space-y-3 pt-2 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="size-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>Instant AI performance forecast with 95% confidence range</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="size-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>Visual assessment sparklines &amp; What-If score simulator</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="size-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>Private, student-scoped portal accessible only to you</span>
            </li>
          </ul>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Northwest University Kano · Faculty of Computing
        </p>
      </aside>

      {/* Right Registration Form Panel */}
      <section className="lg:col-span-7 flex items-center justify-center px-4 py-12 bg-slate-50 dark:bg-slate-950">
        <Card className="w-full max-w-lg p-6 sm:p-8 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-2.5">
              <GraduationCap className="size-3.5" aria-hidden="true" />
              Student Registration
            </span>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50 text-balance">
              Create Student Profile
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 text-pretty">
              Register your Northwest University Kano credentials to view your personal performance dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="reg-name"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Full Name
              </label>
              <Input
                id="reg-name"
                type="text"
                required
                placeholder="e.g. Ibrahim Kabir Abdullahi"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="reg-matric"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
                >
                  Matriculation Number
                </label>
                <Input
                  id="reg-matric"
                  type="text"
                  required
                  placeholder="e.g. UG22CSC2105"
                  value={matricNumber}
                  onChange={(e) => setMatricNumber(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="reg-level"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
                >
                  Academic Level
                </label>
                <Select
                  id="reg-level"
                  value={yearLevel}
                  onValueChange={setYearLevel}
                  options={[...YEAR_LEVEL_OPTIONS]}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-dept"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Department
              </label>
              <Select
                id="reg-dept"
                value={department}
                onValueChange={setDepartment}
                options={[...DEPARTMENTS]}
              />
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Institutional Email Address
              </label>
              <Input
                id="reg-email"
                type="email"
                required
                placeholder="student@nwu.edu.ng"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="reg-password"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Password (minimum 6 characters)
              </label>
              <div className="relative">
                <Input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  placeholder="Create a secure password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10"
                  aria-describedby={error ? "reg-error" : "reg-pw-hint"}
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
              <p
                id="reg-pw-hint"
                className="mt-1 text-[11px] text-slate-500 dark:text-slate-400"
              >
                Must be at least 6 characters long.
              </p>
            </div>

            {error && (
              <p
                id="reg-error"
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
              <UserPlus className="size-4" aria-hidden="true" />
              <span>
                {loading
                  ? "Creating Student Profile…"
                  : "Register & Open My Portal"}
              </span>
            </Button>
          </form>

          <p className="text-center text-xs text-slate-600 dark:text-slate-400">
            Already registered?{" "}
            <Link
              href="/login"
              className="font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Sign In
            </Link>
          </p>
        </Card>
      </section>
    </main>
  )
}
