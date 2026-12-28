import { NextResponse } from "next/server"
import prisma from "@/prisma"
import { getServerSessionUser } from "@/app/api/auth/session/route"

function parseNumberArray(input: unknown, fallback: number[]): number[] {
  if (Array.isArray(input)) {
    const parsed = input
      .map((v) => Number(v))
      .filter((v) => !Number.isNaN(v) && v >= 0 && v <= 100)
    return parsed.length > 0 ? parsed : fallback
  }
  if (typeof input === "string") {
    const parsed = input
      .split(",")
      .map((s) => Number(s.trim()))
      .filter((v) => !Number.isNaN(v) && v >= 0 && v <= 100)
    return parsed.length > 0 ? parsed : fallback
  }
  return fallback
}

// GET /api/performance/data
// Enforces session-aware data isolation:
// - STUDENT role: strictly returns ONLY the signed-in student's own performance & prediction.
// - INSTRUCTOR / ADVISOR / ADMIN role: returns full cohort or specific queried student.
export async function GET(request: Request) {
  try {
    const sessionUser = await getServerSessionUser()
    if (!sessionUser) {
      return NextResponse.json(
        { error: "Authentication required. Please sign in." },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const studentIdParam = searchParams.get("student_id")

    // If signed in as a STUDENT, strictly scope to their own student_id
    if (sessionUser.role === "STUDENT") {
      const ownStudentId = Number(sessionUser.student_id || 1)
      const [student, performance, prediction] = await Promise.all([
        prisma.students.findUnique({ where: { student_id: ownStudentId } }),
        prisma.performanceData.findUnique({ where: { student_id: ownStudentId } }),
        prisma.predictionResult.findByStudentId(ownStudentId),
      ])

      if (!student || !performance) {
        return NextResponse.json(
          { error: "No performance record found for your student profile." },
          { status: 404 }
        )
      }

      return NextResponse.json({
        success: true,
        data: {
          ...performance,
          student,
          prediction,
        },
      })
    }

    // Staff roles (INSTRUCTOR, ADVISOR, ADMIN) can access cohort data
    const [allStudents, allPerformance, allPredictions] = await Promise.all([
      prisma.students.findMany(),
      prisma.performanceData.findMany(),
      prisma.predictionResult.findMany(),
    ])

    const cohort = allStudents.map((student) => {
      const perf = allPerformance.find((p) => p.student_id === student.student_id)
      const pred = allPredictions.find((r) => r.student_id === student.student_id)
      return {
        student,
        performance: perf ?? null,
        prediction: pred ?? null,
      }
    })

    const summary = {
      total_students: cohort.length,
      good_standing_count: cohort.filter(
        (c) => c.prediction?.risk_category === "GOOD_STANDING"
      ).length,
      warning_count: cohort.filter(
        (c) => c.prediction?.risk_category === "WARNING"
      ).length,
      at_risk_count: cohort.filter(
        (c) => c.prediction?.risk_category === "AT_RISK"
      ).length,
    }

    if (studentIdParam) {
      const studentId = Number(studentIdParam)
      const student = await prisma.students.findUnique({
        where: { student_id: studentId },
      })
      const performance = await prisma.performanceData.findUnique({
        where: { student_id: studentId },
      })
      const prediction = await prisma.predictionResult.findByStudentId(studentId)

      if (!student || !performance) {
        return NextResponse.json(
          { error: `No performance record found for student_id=${studentIdParam}` },
          { status: 404 }
        )
      }

      return NextResponse.json({
        success: true,
        data: {
          ...performance,
          student,
          prediction,
        },
        cohort,
        summary,
      })
    }

    return NextResponse.json({
      success: true,
      data: cohort,
      summary,
    })
  } catch (error) {
    console.error("GET /api/performance/data error:", error)
    return NextResponse.json(
      { error: "Failed to retrieve student performance data" },
      { status: 500 }
    )
  }
}

// POST /api/performance/data
// Restricted to INSTRUCTOR / ADVISOR / ADMIN roles
export async function POST(request: Request) {
  try {
    const sessionUser = await getServerSessionUser()
    if (!sessionUser) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      )
    }

    if (sessionUser.role === "STUDENT") {
      return NextResponse.json(
        { error: "Only instructors and academic staff can modify assessment scores." },
        { status: 403 }
      )
    }

    const body = await request.json()

    if (Array.isArray(body.records)) {
      const updatedRecords = []
      for (const rec of body.records) {
        const studentId = Number(rec.student_id)
        if (!studentId || Number.isNaN(studentId)) continue
        const res = await prisma.performanceData.upsertForStudent({
          student_id: studentId,
          assignment_scores: parseNumberArray(rec.assignment_scores, [70, 72, 75]),
          test_results: parseNumberArray(rec.test_results, [68, 70]),
          quiz_grades: parseNumberArray(rec.quiz_grades, [72, 74, 70]),
          attendance_percentage: Math.max(
            0,
            Math.min(100, Number(rec.attendance_percentage ?? 75))
          ),
          lms_engagement_score: Math.max(
            0,
            Math.min(100, Number(rec.lms_engagement_score ?? 70))
          ),
          sponsor_support_score:
            rec.sponsor_support_score !== undefined
              ? Math.max(0, Math.min(100, Number(rec.sponsor_support_score)))
              : undefined,
        })
        updatedRecords.push(res)
      }

      return NextResponse.json(
        {
          success: true,
          imported_count: updatedRecords.length,
          data: updatedRecords,
        },
        { status: 201 }
      )
    }

    const studentId = Number(body.student_id)
    if (!studentId || Number.isNaN(studentId)) {
      return NextResponse.json(
        { error: "A valid student_id is required" },
        { status: 400 }
      )
    }

    const attendance = Number(body.attendance_percentage)
    const lms = Number(body.lms_engagement_score)

    if (
      Number.isNaN(attendance) ||
      attendance < 0 ||
      attendance > 100 ||
      Number.isNaN(lms) ||
      lms < 0 ||
      lms > 100
    ) {
      return NextResponse.json(
        {
          error:
            "Attendance percentage and LMS engagement score must be numbers between 0 and 100",
        },
        { status: 400 }
      )
    }

    const assignmentScores = parseNumberArray(body.assignment_scores, [])
    const testResults = parseNumberArray(body.test_results, [])
    const quizGrades = parseNumberArray(body.quiz_grades, [])

    if (
      assignmentScores.length === 0 ||
      testResults.length === 0 ||
      quizGrades.length === 0
    ) {
      return NextResponse.json(
        {
          error:
            "Please provide at least one valid score (0–100) for assignments, tests, and quizzes",
        },
        { status: 400 }
      )
    }

    const updated = await prisma.performanceData.upsertForStudent({
      student_id: studentId,
      assignment_scores: assignmentScores,
      test_results: testResults,
      quiz_grades: quizGrades,
      attendance_percentage: attendance,
      lms_engagement_score: lms,
      sponsor_support_score:
        body.sponsor_support_score !== undefined
          ? Math.max(0, Math.min(100, Number(body.sponsor_support_score)))
          : undefined,
    })

    return NextResponse.json(
      {
        success: true,
        data: updated.performance,
        prediction: updated.prediction,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("POST /api/performance/data error:", error)
    return NextResponse.json(
      { error: "Internal server error while saving performance data" },
      { status: 500 }
    )
  }
}
