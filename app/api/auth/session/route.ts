import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import bcrypt from "bcryptjs"
import prisma, { type UserRole } from "@/prisma"

export const SESSION_COOKIE_NAME = "nwu_session_user"

export interface SessionUser {
  id: number
  student_id?: number
  matric_number?: string
  name: string
  email: string
  role: UserRole
}

export async function getServerSessionUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies()
    const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value
    if (!raw) return null
    return JSON.parse(decodeURIComponent(raw)) as SessionUser
  } catch {
    return null
  }
}

// GET /api/auth/session — Return current authenticated user from session cookie
export async function GET() {
  const user = await getServerSessionUser()
  if (!user) {
    return NextResponse.json({ authenticated: false, user: null })
  }
  return NextResponse.json({
    authenticated: true,
    user,
  })
}

// POST /api/auth/session — Authenticate credentials & set session cookie
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const email = String(body.email || "").trim().toLowerCase()
    const password = String(body.password || "")

    if (!email || !password) {
      return NextResponse.json(
        { error: "Institutional email and password are required." },
        { status: 400 }
      )
    }

    const existingUser = await prisma.users.findUnique({
      where: { email },
    })

    if (!existingUser) {
      return NextResponse.json(
        { error: "No account found with that institutional email address." },
        { status: 401 }
      )
    }

    const isDemoAccount = existingUser.password_hash.startsWith("$2b$12$demo")
    const isValid = isDemoAccount
      ? password.length >= 6
      : await bcrypt.compare(password, existingUser.password_hash)

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid password. Please check your credentials and try again." },
        { status: 401 }
      )
    }

    const studentRecord = await prisma.students.findUnique({
      where: { user_id: existingUser.user_id },
    })

    const sessionUser: SessionUser = {
      id: existingUser.user_id,
      student_id: studentRecord?.student_id,
      matric_number: studentRecord?.matric_number,
      name: existingUser.name,
      email: existingUser.email,
      role: existingUser.role,
    }

    const cookieStore = await cookies()
    cookieStore.set(
      SESSION_COOKIE_NAME,
      encodeURIComponent(JSON.stringify(sessionUser)),
      {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 30 * 24 * 60 * 60,
      }
    )

    return NextResponse.json({
      authenticated: true,
      user: sessionUser,
    })
  } catch (error) {
    console.error("POST /api/auth/session error:", error)
    return NextResponse.json(
      { error: "Internal server error during sign in." },
      { status: 500 }
    )
  }
}

// DELETE /api/auth/session — Clear session cookie (Sign Out)
export async function DELETE() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE_NAME)
  return NextResponse.json({ authenticated: false, user: null })
}
