import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import bcrypt from "bcryptjs"
import prisma, { type UserRole, type YearLevel } from "@/prisma"

const SESSION_COOKIE_NAME = "nwu_session_user"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      name,
      email,
      password,
      role = "STUDENT",
      matric_number,
      department = "Computer Science",
      year_level = "YEAR_4",
    } = body

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required" },
        { status: 400 }
      )
    }

    if (String(password).length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      )
    }

    const existing = await prisma.users.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json(
        { error: "An account with this institutional email already exists" },
        { status: 409 }
      )
    }

    const passwordHash = await bcrypt.hash(String(password), 12)
    const normalizedRole: UserRole = [
      "STUDENT",
      "INSTRUCTOR",
      "ADVISOR",
      "ADMIN",
    ].includes(role)
      ? role
      : "STUDENT"

    const newUser = await prisma.users.create({
      data: {
        name: String(name).trim(),
        email: String(email).trim().toLowerCase(),
        password_hash: passwordHash,
        role: normalizedRole,
      },
    })

    let studentRecord = null
    if (normalizedRole === "STUDENT") {
      const generatedMatric =
        matric_number && String(matric_number).trim().length > 0
          ? String(matric_number).trim().toUpperCase()
          : `UG24CSC${1100 + newUser.user_id}`

      studentRecord = await prisma.students.create({
        data: {
          user_id: newUser.user_id,
          name: newUser.name,
          email: newUser.email,
          matric_number: generatedMatric,
          department: String(department),
          year_level: (year_level as YearLevel) || "YEAR_4",
        },
      })
    }

    const sessionUser = {
      id: newUser.user_id,
      student_id: studentRecord?.student_id,
      matric_number: studentRecord?.matric_number,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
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

    return NextResponse.json(
      {
        id: newUser.user_id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        student_created: Boolean(studentRecord),
        student: studentRecord,
        user: sessionUser,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
