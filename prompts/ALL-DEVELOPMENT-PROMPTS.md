# Development Prompts for: An AI web-based student performance prediction system

- **Student:** Ibrahim Kabir Abdullahi (UG22CSC2099)
- **Supervisor:** Dr Abubakar Ado Rogo
- **Tech Stack:** TypeScript, Node.js, Next.js, Prisma ORM
- **Extracted Context:** 0 FR(s), 0 NFR(s), 0 Module(s), 0 Test Case(s)
- **Source Files Read:** `student-config.json`, `chapters/src/chapter-1.md`, `chapters/src/chapter-2.md`, `chapters/src/chapter-3.md`, `chapters/src/chapter-4.md`, `chapters/src/chapter-5.md`, `project-docs/SRS.md`, `project-docs/DEVELOPMENT-PLAN.md`, `project-docs/PROJECT-OVERVIEW.md`

> Execute these prompts **in order (Step 1 → Step 7)** with your AI coding agent. When you update your chapters or SRS later, re-run `npx cs-project-guide prompts` (or `generate --pdf`) to refresh these prompts automatically.

---

## Step 1: Project Initialization & Clean Architecture

**Goal:** Bootstrap the codebase using TypeScript, Node.js, Next.js, Prisma ORM aligned with Chapter 3 Design and project-docs/DEVELOPMENT-PLAN.md.

```markdown
You are building the software implementation for the B.Sc. Computer Science thesis: "An AI web-based student performance prediction system".

First, read these context files in the workspace: `student-config.json`, `chapters/src/chapter-1.md`, `chapters/src/chapter-2.md`, `chapters/src/chapter-3.md`, `chapters/src/chapter-4.md`, `chapters/src/chapter-5.md`, `project-docs/SRS.md`, `project-docs/DEVELOPMENT-PLAN.md`, `project-docs/PROJECT-OVERVIEW.md`.

Project Objectives (from Chapter 1):
(See Section 1.3 of Chapter 1)
1. To conduct a comprehensive literature review of machine learning models and techniques used in student performance prediction.
2. To collect and preprocess student performance data from multiple sources at Northwest University Kano.
3. To develop and train machine learning models—including Random Forest, Extra Tree Classifier, and Logistic Regression—for accurate performance prediction.
4. To implement a web-based platform using the modern web stack (TypeScript, Node.js, Next.js, Prisma ORM) that supports student registration, data input, predictive modeling, and result visualization.
5. To classify students into risk categories (At Risk, Warning, Good Standing) based on predicted performance.
6. To provide personalized study plan recommendations based on predicted knowledge gaps.
7. To evaluate the system's effectiveness through usability testing and prediction accuracy assessment.

Adopted Process Model: This chapter presents the system analysis and design methodology adopted for the development of the AI-based Student Performance Prediction System. The chapter outlines the research design, system requirements, architectural design, machine learning methodology, and implementation strategy. The study follows a Research and Development (R&D) approach, combining qualitative and quantitative methods to design, develop, and evaluate a functional web-based system for student performance prediction at Northwest University Kano.

Tasks for Step 1:
1. Initialize the application workspace cleanly using the configured tech stack: **TypeScript, Node.js, Next.js, Prisma ORM**.
2. Configure TypeScript/strict typing, linting, `.env.example`, `.gitignore`, and README run instructions.
3. Create the foundational directory layout (pages/UI routes, backend API/route handlers, database/ORM layer, validation helpers, tests) matching Section 3.3 / 4.3 Architecture.
4. Verify the base starter app compiles and runs cleanly with zero errors before building features.
5. Keep track of real folder/file paths so `project-docs/PROJECT-OVERVIEW.md` reflects the real code.
```

---

## Step 2: Database Schema, Constraints & Seed Data

**Goal:** Translate Chapter 3 entities/ERD and NFR data-integrity rules into concrete database models, migrations, and seed scripts.

```markdown
Continue building "An AI web-based student performance prediction system" using **TypeScript, Node.js, Next.js, Prisma ORM**.

Read Chapter 3 (System Design / ERD) and `project-docs/SRS.md`:
- Derive measurable performance, security, usability, reliability, and scalability targets from Section 3.2.3.2 / SRS.

Tasks for Step 2:
1. Design the database schema (e.g., `prisma/schema.prisma` or equivalent ORM models for the stack) covering all entities, relations, foreign keys, and enums implied by:
- Derive every functional requirement directly from `chapters/chapter-3.md` (Section 3.2.3.1) and `project-docs/SRS.md`.
2. Enforce database-level integrity constraints required by the NFRs (e.g., unique constraints preventing duplicate/overlapping records under concurrency, NOT NULL checks, indexed search columns).
3. Run initial schema migration / push and verify the generated ORM client works.
4. Write an idempotent database seed script (`prisma/seed.ts` or equivalent) populating realistic test records covering every user role and entity.
5. Expose a clean singleton DB client helper (e.g., `src/lib/prisma.ts`) and verify schema & seed execution.
```

---

## Step 3: Authentication, Security & Role-Based Access Control

**Goal:** Implement secure user registration, login, password hashing, and role guards matching SRS User Classes and security NFRs.

```markdown
Continue building "An AI web-based student performance prediction system" (Step 3: Authentication & Access Control).

User Classes to support:
- Extract every actor / user role from Chapter 3 (`3.3.1 Use Case Diagram`) and `project-docs/SRS.md` (`2.3 User Classes`).

Security & Auth Requirements:
- Derive every functional requirement directly from `chapters/chapter-3.md` (Section 3.2.3.1) and `project-docs/SRS.md`.
- Derive measurable performance, security, usability, reliability, and scalability targets from Section 3.2.3.2 / SRS.

Tasks for Step 3:
1. Implement user registration and login endpoints/actions with server-side schema validation and salted password hashing (e.g., bcrypt/argon2 — never store plaintext passwords).
2. Implement authenticated session management (HTTP-only cookies / NextAuth / signed JWT) preserving the user role cleanly.
3. Build reusable server-side authorization guards so privileged operations (e.g., Admin / Owner routes) strictly reject unauthorized or unauthenticated callers with 401/403.
4. Implement Registration and Login UI forms with clear validation feedback.
5. Verify registration, login, logout, invalid credentials rejection, and protected route enforcement.
```

---

## Step 4: Core Backend APIs & Business Logic

**Goal:** Implement every backend route, query, transaction, and validation required by FR-01 through the final FR.

```markdown
Continue building "An AI web-based student performance prediction system" (Step 4: Core Backend Services & API Routes).

Implement ALL Functional Requirements specified in the SRS and Chapter 3:
- Derive every functional requirement directly from `chapters/chapter-3.md` (Section 3.2.3.1) and `project-docs/SRS.md`.

Enforce ALL Non-Functional Requirements:
- Derive measurable performance, security, usability, reliability, and scalability targets from Section 3.2.3.2 / SRS.

Tasks for Step 4:
1. Build well-structured API route handlers / server actions for each Functional Requirement above (`FR-xx`).
2. Validate every request payload on the server, return clean HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`), and surface clear JSON error messages.
3. Wrap state-changing workflows (such as bookings/orders/records that check conflicts before insert) in atomic database transactions.
4. Ensure search/filter/query endpoints stay fast and paginated/indexed.
5. Document exact request/response contracts cleanly so frontend pages and integration tests stay aligned.
```

---

## Step 5: Frontend Pages, Workflows & Dashboards

**Goal:** Implement every user-facing page and dashboard documented in Chapter 4 (Section 4.4) and SRS Section 4.1.

```markdown
Continue building "An AI web-based student performance prediction system" (Step 5: Frontend User Interface & Dashboards).

Build clean, responsive pages matching these target modules in Section 4.4 / SRS:
- Implement one screen/module per core feature specified in Chapter 3 and Section 4.4.

Tasks for Step 5:
1. Build responsive desktop + mobile layouts for every module listed above, keeping core user journeys simple and intuitive (matching usability NFRs).
2. Connect every UI screen directly to the live backend APIs from Step 4 (no hardcoded fake arrays for runtime data).
3. Implement loading states, empty states, form validation messages, and confirmation dialogs for state-changing actions.
4. Enforce role-aware navigation (public/user views vs authenticated user history vs admin/owner management dashboards).
5. Run a production build / typecheck to confirm zero TypeScript or bundle errors across all pages.
```

---

## Step 6: Automated Testing, Real Test Execution & Screenshots

**Goal:** Verify every test case (TC-01..TC-xx), record real actual results, and capture authentic screenshots from the running app.

```markdown
Test and verify "An AI web-based student performance prediction system" thoroughly (Step 6: Testing & Evidence Capture).

Execute EVERY Test Case defined in Chapter 4 (Section 4.6) and the SRS:
- Execute one end-to-end test case per Functional Requirement (`FR-01`..`FR-xx`) and record actual results.

Tasks for Step 6:
1. Write automated unit tests covering core business rules / validation logic and integration tests covering API routes + database transactions (including conflict/error paths).
2. Start the application locally against the seeded database and execute every `TC-xx` scenario cleanly.
3. Produce an honest Markdown summary of the **actual observed output** and exact `Pass` / `Fail` status for every test case (fix any failing defect and re-run). Never invent results.
4. Capture real screenshots of every implemented module screen listed in Section 4.4 (`Figure 4.1`, `Figure 4.2`, ...) saved in an `assets/screenshots/` folder (or guide the student on exact URLs/steps to capture them).
```

---

## Step 7: Sync Real Code, Screenshots & Test Results Back into Thesis & Docs

**Goal:** Update Chapter 4, Chapter 5, Abstract, and PROJECT-OVERVIEW.md with real implemented evidence, then compile final DOCX & PDF.

```markdown
Final documentation sync for "An AI web-based student performance prediction system" (Step 7: Thesis & Companion Docs Finalization).

Strictly follow the `cs-project-guide` skill (integrity rules, CSC4600 formatting, present tense in Chapter 4, past/present tense in Chapter 5).

Tasks for Step 7:
1. Inspect the actual codebase built in Steps 1–5 and update `project-docs/PROJECT-OVERVIEW.md` so the directory tree, schema description, and request flows describe the **real implemented files**.
2. Update Chapter 4 (`chapters/src/chapter-4.md` or `chapters/chapter-4.md` Section 4.2, 4.3, 4.4, 4.5, and 4.6) in the present tense:
   - Document the real tools/packages used and real endpoints/models touched.
   - Insert real screenshot references / verified Figure captions (`Figure 4.1 ...`) below figures.
   - Populate `Table 4.1 System test cases` with the **real executed Actual Result and Pass/Fail status** from Step 6 (only for tests actually executed; keep `{{...}}` for any user acceptance tests not yet run).
3. Update Chapter 5 (`5.1 Summary`, `5.2 Conclusion`, `5.3 Recommendation`) so every Chapter 1 objective is explicitly evaluated, and finalize the single-paragraph `ABSTRACT` in `chapters/src/front-matter.md`.
4. Ensure `project-docs/SRS.md` traceability matrix matches Chapter 4 test results.
5. Run `npx cs-project-guide generate --pdf` and verify all DOCX/PDF page numbers, TOC, List of Tables, and List of Figures.
```

---
