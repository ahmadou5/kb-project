#!/usr/bin/env node
/**
 * Capture clean 1280x800 desktop screenshots from the running Next.js production server
 * (http://localhost:3000) into chapters/figures/ for Chapter 4 of the CSC4600 thesis.
 */
import { createRequire } from "node:module"
import path from "node:path"
import fs from "node:fs"
import { fileURLToPath } from "node:url"

const require = createRequire(import.meta.url)
const { chromium } = require("/home/ahmadou/.npm/_npx/e41f203b7505f1fb/node_modules/playwright")

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT_DIR = path.resolve(__dirname, "..", "chapters", "figures")
const BASE_URL = process.env.APP_URL || "http://127.0.0.1:3000"

fs.mkdirSync(OUT_DIR, { recursive: true })
const delay = (ms) => new Promise((r) => setTimeout(r, ms))

async function gotoPage(page, urlPath) {
  await page.goto(`${BASE_URL}${urlPath}`, { waitUntil: "load", timeout: 25000 })
  await delay(600)
}

async function snap(page, filename, fullPage = false) {
  await page.evaluate(() => window.scrollTo(0, 0))
  await delay(250)
  const outPath = path.join(OUT_DIR, filename)
  await page.screenshot({ path: outPath, fullPage })
  console.log("Captured:", filename)
}

async function main() {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  })

  try {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 2,
    })
    const page = await context.newPage()

    // Ensure Light Mode & signed out
    await gotoPage(page, "/")
    await page.evaluate(async () => {
      localStorage.setItem("nwu-theme", "light")
      document.documentElement.classList.remove("dark")
      await fetch("/api/auth/session", { method: "DELETE" })
    })

    // Figure 4.2: Home Overview Page
    await gotoPage(page, "/")
    await snap(page, "figure-4-2.png", false)

    // Figure 4.3: Institutional Sign-In Page
    await gotoPage(page, "/login")
    await snap(page, "figure-4-3.png", false)

    // Sign in as Student (Ibrahim Kabir Abdullahi — UG22CSC2099)
    await page.evaluate(async () => {
      await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "ibrahim.kabir@nwu.edu.ng",
          password: "password123",
        }),
      })
    })

    // Figure 4.4: Student Portal Step 1 (Forecast Gauge & NUC 30/70 Exam Targets)
    await gotoPage(page, "/student")
    await page.waitForSelector('[role="tab"]', { timeout: 15000 })
    await delay(500)
    await snap(page, "figure-4-4.png", false)

    // Figure 4.5: Student Portal Step 2 (Assessment Sparklines & Forecast Drivers)
    await page.getByRole("tab", { name: /Assessments & Drivers/i }).click()
    await delay(400)
    await snap(page, "figure-4-5.png", false)

    // Sign in as Instructor (Dr Abubakar Ado Rogo)
    await page.evaluate(async () => {
      await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "abubakar.rogo@nwu.edu.ng",
          password: "password123",
        }),
      })
    })

    // Figure 4.6: Instructor Workspace Step 1 (Priority Triage & Interventions)
    await gotoPage(page, "/instructor")
    await page.waitForSelector('[role="tab"]', { timeout: 15000 })
    await delay(500)
    await snap(page, "figure-4-6.png", false)

    // Figure 4.7: Instructor Workspace Step 2 (Cohort Roster + Student Details Sheet)
    await page.getByRole("tab", { name: /Cohort Roster/i }).click()
    await delay(400)
    await page.getByRole("button", { name: /^Details$/i }).first().click()
    await delay(400)
    await snap(page, "figure-4-7.png", false)
    await page.keyboard.press("Escape")
    await delay(250)

    // Figure 4.8: Instructor Workspace Step 3 (Guided Score Entry & Live Forecast Preview)
    await page.getByRole("tab", { name: /Record Scores & CSV/i }).click()
    await delay(400)
    await snap(page, "figure-4-8.png", false)

    // Figure 4.9: Model Analytics Step 1 (Classifier Comparison & Benchmark Chart)
    await gotoPage(page, "/dashboard")
    await page.waitForSelector('[role="tab"]', { timeout: 15000 })
    await delay(500)
    await snap(page, "figure-4-9.png", false)

    // Figure 4.10: Model Analytics Step 3 (Feature Importance Breakdown & Retrain)
    await page.getByRole("tab", { name: /Feature Drivers & Retrain/i }).click()
    await delay(400)
    await snap(page, "figure-4-10.png", false)

    console.log("Successfully captured all 9 live screenshots (figure-4-2.png .. figure-4-10.png)")
  } finally {
    await browser.close()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
