import { NextResponse } from "next/server"
import { getServerSessionUser } from "@/app/api/auth/session/route"

export type InterventionStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED"
export type InterventionActionType =
  | "ADVISING_SESSION"
  | "PEER_TUTORING"
  | "ATTENDANCE_WARNING"
  | "COURSEWORK_EXTENSION"
  | "COUNSELING_REFERRAL"

export interface InterventionRecord {
  intervention_id: number
  student_id: number
  advisor_name: string
  action_type: InterventionActionType
  status: InterventionStatus
  note: string
  created_at: string
  updated_at: string
}

const INITIAL_INTERVENTIONS: InterventionRecord[] = [
  {
    intervention_id: 1,
    student_id: 9, // Bashir Garba Dala (At Risk)
    advisor_name: "Dr Abubakar Ado Rogo",
    action_type: "ATTENDANCE_WARNING",
    status: "IN_PROGRESS",
    note: "Sent formal attendance notice (33.0%) and scheduled level advisor check-in for Thursday 10:00 AM.",
    created_at: "2026-11-16T09:15:00.000Z",
    updated_at: "2026-11-16T09:15:00.000Z",
  },
  {
    intervention_id: 2,
    student_id: 3, // Musa Sani Fagge (At Risk)
    advisor_name: "Dr Abubakar Ado Rogo",
    action_type: "PEER_TUTORING",
    status: "OPEN",
    note: "Referred to CSC 300L departmental peer tutorial group for weekly problem sets.",
    created_at: "2026-11-17T14:20:00.000Z",
    updated_at: "2026-11-17T14:20:00.000Z",
  },
]

const globalForInterventions = globalThis as unknown as {
  __nwuInterventions?: InterventionRecord[]
}

function getInterventions(): InterventionRecord[] {
  if (!globalForInterventions.__nwuInterventions) {
    globalForInterventions.__nwuInterventions = structuredClone(
      INITIAL_INTERVENTIONS
    )
  }
  return globalForInterventions.__nwuInterventions
}

// GET /api/interventions — Return all logged advisor interventions (or filtered by ?student_id=)
export async function GET(request: Request) {
  const sessionUser = await getServerSessionUser()
  if (!sessionUser) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 }
    )
  }

  const { searchParams } = new URL(request.url)
  const studentIdParam = searchParams.get("student_id")
  const all = getInterventions()

  if (sessionUser.role === "STUDENT") {
    const ownId = Number(sessionUser.student_id || 1)
    return NextResponse.json({
      success: true,
      data: all.filter((i) => i.student_id === ownId),
    })
  }

  if (studentIdParam) {
    const targetId = Number(studentIdParam)
    return NextResponse.json({
      success: true,
      data: all.filter((i) => i.student_id === targetId),
    })
  }

  return NextResponse.json({ success: true, data: all })
}

// POST /api/interventions — Log a new closed-loop advisor intervention (Staff only)
export async function POST(request: Request) {
  const sessionUser = await getServerSessionUser()
  if (!sessionUser) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 }
    )
  }
  if (sessionUser.role === "STUDENT") {
    return NextResponse.json(
      { error: "Only instructors and advisors can log interventions." },
      { status: 403 }
    )
  }

  try {
    const body = await request.json()
    const studentId = Number(body.student_id)
    const actionType = String(body.action_type || "ADVISING_SESSION") as InterventionActionType
    const status = String(body.status || "IN_PROGRESS") as InterventionStatus
    const note = String(body.note || "").trim()

    if (!studentId || Number.isNaN(studentId)) {
      return NextResponse.json(
        { error: "A valid student_id is required." },
        { status: 400 }
      )
    }

    if (note.length < 4) {
      return NextResponse.json(
        { error: "Please include a brief intervention note (at least 4 characters)." },
        { status: 400 }
      )
    }

    const list = getInterventions()
    const nextId =
      list.reduce((max, item) => Math.max(max, item.intervention_id), 0) + 1
    const now = new Date().toISOString()

    const created: InterventionRecord = {
      intervention_id: nextId,
      student_id: studentId,
      advisor_name: sessionUser.name,
      action_type: actionType,
      status,
      note,
      created_at: now,
      updated_at: now,
    }

    list.unshift(created)
    return NextResponse.json({ success: true, data: created }, { status: 201 })
  } catch (err) {
    console.error("POST /api/interventions error:", err)
    return NextResponse.json(
      { error: "Failed to log intervention." },
      { status: 500 }
    )
  }
}

// PATCH /api/interventions — Update status of an existing intervention (Close the loop)
export async function PATCH(request: Request) {
  const sessionUser = await getServerSessionUser()
  if (!sessionUser || sessionUser.role === "STUDENT") {
    return NextResponse.json({ error: "Unauthorized." }, { status: 403 })
  }

  try {
    const body = await request.json()
    const id = Number(body.intervention_id)
    const nextStatus = String(body.status || "RESOLVED") as InterventionStatus
    const list = getInterventions()
    const found = list.find((i) => i.intervention_id === id)
    if (!found) {
      return NextResponse.json(
        { error: "Intervention record not found." },
        { status: 404 }
      )
    }
    found.status = nextStatus
    found.updated_at = new Date().toISOString()
    return NextResponse.json({ success: true, data: found })
  } catch {
    return NextResponse.json(
      { error: "Failed to update intervention status." },
      { status: 500 }
    )
  }
}

