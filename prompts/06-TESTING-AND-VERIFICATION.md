# Step 6: Automated Testing, Real Test Execution & Screenshots

> **Goal:** Verify every test case (TC-01..TC-xx), record real actual results, and capture authentic screenshots from the running app.

Copy and paste the prompt below into your AI coding agent:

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
