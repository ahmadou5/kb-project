# Step 2: Database Schema, Constraints & Seed Data

> **Goal:** Translate Chapter 3 entities/ERD and NFR data-integrity rules into concrete database models, migrations, and seed scripts.

Copy and paste the prompt below into your AI coding agent:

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
