# Step 4: Core Backend APIs & Business Logic

> **Goal:** Implement every backend route, query, transaction, and validation required by FR-01 through the final FR.

Copy and paste the prompt below into your AI coding agent:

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
