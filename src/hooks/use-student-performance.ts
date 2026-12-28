import { useCallback, useEffect, useState } from "react"
import type {
  PerformanceDataRecord,
  PredictionResultRecord,
  StudentRecord,
} from "@/prisma"

export interface StudentPerformanceFull extends PerformanceDataRecord {
  student?: StudentRecord
  prediction?: PredictionResultRecord | null
}

export interface CohortStudentEntry {
  student: StudentRecord
  performance: PerformanceDataRecord | null
  prediction: PredictionResultRecord | null
}

export interface CohortSummary {
  total_students: number
  good_standing_count: number
  warning_count: number
  at_risk_count: number
}

export function useStudentPerformance(studentId = "1") {
  const [performance, setPerformance] = useState<StudentPerformanceFull | null>(null)
  const [cohort, setCohort] = useState<CohortStudentEntry[]>([])
  const [summary, setSummary] = useState<CohortSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPerformance = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(
        `/api/performance/data?student_id=${encodeURIComponent(studentId)}`,
        {
          credentials: "include",
        }
      )
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}))
        throw new Error(errBody.error || "Failed to fetch performance data")
      }
      const data = await res.json()
      setPerformance(data.data || null)
      setCohort(data.cohort || [])
      setSummary(data.summary || null)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }, [studentId])

  useEffect(() => {
    fetchPerformance()
  }, [fetchPerformance])

  return {
    performance,
    cohort,
    summary,
    loading,
    error,
    refresh: fetchPerformance,
  }
}
