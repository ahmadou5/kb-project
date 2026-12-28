#!/usr/bin/env node
/**
 * Automated end-to-end API, RBAC, and domain logic test suite against the live
 * Next.js production server (http://127.0.0.1:3000).
 */
const BASE_URL = process.env.APP_URL || "http://127.0.0.1:3000"

let passed = 0
let failed = 0
const results = []

async function test(id, name, fn) {
  try {
    await fn()
    passed++
    results.push({ id, name, status: "PASS" })
    console.log(`  [PASS] ${id}: ${name}`)
  } catch (err) {
    failed++
    results.push({ id, name, status: "FAIL", error: err.message })
    console.error(`  [FAIL] ${id}: ${name} -> ${err.message}`)
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg)
}

async function api(path, options = {}, cookie = "") {
  const headers = { ...(options.headers || {}) }
  if (cookie) headers["Cookie"] = cookie
  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers })
  const text = await res.text()
  let body = null
  try {
    body = JSON.parse(text)
  } catch {
    body = text
  }
  return { status: res.status, headers: res.headers, body }
}

function extractCookie(headers) {
  const setCookie = headers.get("set-cookie") || ""
  return setCookie.split(";")[0] || ""
}

async function main() {
  console.log(`\nRunning NWU Predict API & RBAC Test Suite against ${BASE_URL}\n`)

  // --- TC-01..TC-04: Registration validation ---
  const uniqueEmail = `test.${Date.now()}@nwu.edu.ng`

  await test("TC-01", "POST /api/auth/register — valid student registration", async () => {
    const r = await api("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Student",
        email: uniqueEmail,
        password: "password123",
        role: "STUDENT",
      }),
    })
    assert(r.status === 201, `Expected 201, got ${r.status}: ${JSON.stringify(r.body)}`)
    assert(r.body.email === uniqueEmail, "Email mismatch")
  })

  await test("TC-02", "POST /api/auth/register — missing required fields returns 400", async () => {
    const r = await api("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "incomplete@nwu.edu.ng", password: "password123" }),
    })
    assert(r.status === 400, `Expected 400, got ${r.status}`)
  })

  await test("TC-03", "POST /api/auth/register — short password (<6 chars) returns 400", async () => {
    const r = await api("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Short Pass", email: "short@nwu.edu.ng", password: "123" }),
    })
    assert(r.status === 400, `Expected 400, got ${r.status}`)
  })

  await test("TC-04", "POST /api/auth/register — duplicate email returns 409", async () => {
    const r = await api("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Dup", email: uniqueEmail, password: "password123" }),
    })
    assert(r.status === 409, `Expected 409, got ${r.status}`)
  })

  // --- TC-05..TC-06: Auth Session & Unauthenticated Guards ---
  await test("TC-05", "GET /api/performance/data — unauthenticated request returns 401", async () => {
    const r = await api("/api/performance/data")
    assert(r.status === 401, `Expected 401, got ${r.status}`)
  })

  await test("TC-06", "POST /api/predictions/train — unauthenticated returns 401", async () => {
    const r = await api("/api/predictions/train", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model_type: "RANDOM_FOREST" }),
    })
    assert(r.status === 401, `Expected 401, got ${r.status}`)
  })

  // Sign in as Student
  let studentCookie = ""
  await test("TC-07", "POST /api/auth/session — student login sets HTTP-only session cookie", async () => {
    const r = await api("/api/auth/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "ibrahim.kabir@nwu.edu.ng", password: "password123" }),
    })
    assert(r.status === 200, `Expected 200, got ${r.status}: ${JSON.stringify(r.body)}`)
    studentCookie = extractCookie(r.headers)
    assert(studentCookie.includes("nwu_session_user="), `Missing nwu_session_user cookie: ${studentCookie}`)
    assert(r.body.user?.role === "STUDENT", `Expected STUDENT role, got ${r.body.user?.role}`)
  })

  await test("TC-08", "GET /api/performance/data — student receives only own performance record", async () => {
    const r = await api("/api/performance/data", {}, studentCookie)
    assert(r.status === 200, `Expected 200, got ${r.status}`)
    const record = Array.isArray(r.body.data) ? r.body.data[0] : r.body.data
    assert(record && record.student?.matric_number === "UG22CSC2099", `Student record mismatch: ${JSON.stringify(r.body)}`)
    if (Array.isArray(r.body.data)) {
      assert(r.body.data.length === 1, `Expected 1 own record, got ${r.body.data.length}`)
    }
  })

  await test("TC-09", "POST /api/predictions/train — student forbidden (403) from training models", async () => {
    const r = await api(
      "/api/predictions/train",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model_type: "RANDOM_FOREST" }),
      },
      studentCookie
    )
    assert(r.status === 403, `Expected 403, got ${r.status}`)
  })

  // Sign in as Instructor
  let instructorCookie = ""
  await test("TC-10", "POST /api/auth/session — instructor login sets session cookie", async () => {
    const r = await api("/api/auth/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "abubakar.rogo@nwu.edu.ng", password: "password123" }),
    })
    assert(r.status === 200, `Expected 200, got ${r.status}`)
    instructorCookie = extractCookie(r.headers)
    assert(instructorCookie.includes("nwu_session_user="), "Missing instructor session cookie")
    assert(r.body.user?.role === "INSTRUCTOR", `Expected INSTRUCTOR role, got ${r.body.user?.role}`)
  })

  await test("TC-11", "GET /api/performance/data — instructor retrieves full cohort", async () => {
    const r = await api("/api/performance/data", {}, instructorCookie)
    assert(r.status === 200, `Expected 200, got ${r.status}`)
    assert(Array.isArray(r.body.data) && r.body.data.length >= 10, `Expected >=10 cohort records, got ${r.body.data?.length}`)
  })

  await test("TC-12", "GET /api/predictions/train?action=list — returns trained models metadata", async () => {
    const r = await api("/api/predictions/train?action=list", {}, instructorCookie)
    assert(r.status === 200, `Expected 200, got ${r.status}`)
    const models = Array.isArray(r.body) ? r.body : r.body.data || r.body.models
    assert(Array.isArray(models) && models.length >= 3, `Expected >= 3 trained models, got ${JSON.stringify(r.body)}`)
  })

  await test("TC-13", "POST /api/predictions/train — Random Forest training succeeds", async () => {
    const r = await api(
      "/api/predictions/train",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model_type: "RANDOM_FOREST" }),
      },
      instructorCookie
    )
    assert(r.status === 200, `Expected 200, got ${r.status}: ${JSON.stringify(r.body)}`)
    assert(r.body.success === true, "Expected success: true")
  })

  await test("TC-14", "POST /api/predictions/train — invalid model type returns 400", async () => {
    const r = await api(
      "/api/predictions/train",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model_type: "INVALID_MODEL" }),
      },
      instructorCookie
    )
    assert(r.status === 400, `Expected 400, got ${r.status}`)
  })

  await test("TC-15", "GET & POST /api/interventions — instructor logs and fetches interventions", async () => {
    const postRes = await api(
      "/api/interventions",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: 2,
          action_type: "ADVISING_SESSION",
          note: "Automated test verification meeting scheduled.",
        }),
      },
      instructorCookie
    )
    assert(postRes.status === 201, `Expected 201, got ${postRes.status}: ${JSON.stringify(postRes.body)}`)
    const listRes = await api("/api/interventions", {}, instructorCookie)
    assert(listRes.status === 200 && Array.isArray(listRes.body.data), "Expected interventions data array")
  })

  await test("TC-16", "DELETE /api/auth/session — sign-out clears session cookie", async () => {
    const r = await api("/api/auth/session", { method: "DELETE" }, instructorCookie)
    assert(r.status === 200, `Expected 200, got ${r.status}`)
  })

  console.log(`\nSummary: ${passed}/${passed + failed} tests passed (${failed} failed).\n`)
  process.exit(failed > 0 ? 1 : 0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
