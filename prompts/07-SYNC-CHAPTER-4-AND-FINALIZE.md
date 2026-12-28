# Step 7: Sync Real Code, Screenshots & Test Results Back into Thesis & Docs

> **Goal:** Update Chapter 4, Chapter 5, Abstract, and PROJECT-OVERVIEW.md with real implemented evidence, then compile final DOCX & PDF.

Copy and paste the prompt below into your AI coding agent:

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
