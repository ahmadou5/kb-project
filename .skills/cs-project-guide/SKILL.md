---
name: cs-project-guide
description: Comprehensive chapter-by-chapter writing guide, academic standards, integrity rules, and project-type variations for B.Sc. Computer Science software projects and theses. Use when writing, structuring, or reviewing final-year computer science project reports or theses.
---

# Northwest Computer Science Project Writing Guide

This skill provides a rigorous, chapter-by-chapter guide, formatting standards, and integrity rules for writing B.Sc. Computer Science software projects and theses (total body typically 12,000–18,000 words, scaled to project ambition).

---

## 0. Agent Workflow & Web-Research Mandate

**The AI agent writes the researched prose; the CLI formats and compiles it.**

- **CLI is Formatter & Compiler Only:** `npx cs-project-guide generate --pdf` never writes chapter prose or dummy `{{Insert ...}}` scaffolds. It builds the Cover Page, Declaration, and Certification from `student-config.json`, computes the Table of Contents, List of Tables, and List of Figures with exact page numbers, assembles cumulative `chapters/chapter-N.md` files, and exports `.docx` and `.pdf` in strict `CSC4600 Project Template.docx` formatting.
- **Browse the Internet First:** Whenever writing or updating any chapter, **search and browse the web** for real, verifiable literature, peer-reviewed papers (Google Scholar, IEEE Xplore, ACM, arXiv, ScienceDirect, Nigerian academic repositories), current official statistics, and framework documentation. Record verified sources (author, year, title, venue, DOI/URL, key findings) in `research/sources.md` before citing them. Never guess citations, statistics, or system details from memory.
- **Read Project Context:** Read `student-config.json` and any existing application codebase in the workspace so the report, SRS, Development Plan, and Project Overview reflect the student's actual project, domain, user roles, and `techStack`.
- **Where the Agent Writes:**
  - `chapters/src/chapter-1.md` … `chapters/src/chapter-5.md` — One chapter per file using the exact CSC4600 chapter headings and sections below. Do **not** include the Cover Page, Declaration, Certification, TOC, List of Tables, or List of Figures inside `chapters/src/chapter-*.md`; the CLI prepends and computes them automatically.
  - `chapters/src/front-matter.md` — `# DEDICATION`, `# ACKNOWLEDGEMENT`, and `# ABSTRACT` (drafted once the project results are clear).
  - `chapters/src/references.md` — Verified APA 7 bibliographic entries (one paragraph per reference, alphabetical). The CLI automatically includes cited entries in cumulative builds.
  - `chapters/src/appendices.md` — Optional appendices (`# APPENDIX A`, etc.).
  - `project-docs/SRS.md`, `project-docs/DEVELOPMENT-PLAN.md`, `project-docs/PROJECT-OVERVIEW.md` — Companion engineering documents tailored to the actual project (start directly with `# 1. ...`; the CLI prepends the CSC4600 cover and TOC).
- **Zero Dummy Prose Placeholders:** Never write `{{Insert Background...}}` or `{{Insert Literature Review...}}`. Write complete academic prose from researched sources. Reserve `{{...}}` strictly for runtime/fieldwork artifacts that only the student can supply after executing or surveying (e.g., `{{Insert screenshot from running system}}`, `{{Pass/Fail after testing}}`).
- **Compile & Generate Development Prompts:** After writing source files, run `npx cs-project-guide generate --pdf` to assemble `chapters/chapter-1.md..5.md`, compile `.docx` and `.pdf` outputs, and generate tailored step-by-step AI development prompts inside `prompts/` (`00-MASTER-WORKFLOW.md`, Steps `01`–`07`, and `ALL-DEVELOPMENT-PROMPTS.md`) based on the written chapters and `project-docs/`. You can also refresh prompts anytime via `npx cs-project-guide prompts`.

---

## 1. Document Formatting & Visual Style Standard (CSC4600 Reference Standard)

Every generated project report, Markdown source, and exported DOCX/PDF must strictly conform to the **Northwest University Kano `CSC4600 Project Template.docx`** standard:

- **Font Family & Size:**
  - Use **Times New Roman**, **12 pt** font size throughout the entire document (cover page, preliminary pages, body text, and all headings).
  - **Exception:** Table and figure captions must use **Times New Roman, 10 pt** font size.
- **Line Spacing & Alignment:**
  - **Line Spacing:** **1.5 line spacing** (`360` twips / auto line rule in Word) throughout the document.
  - **Body Justification:** All body paragraphs and list items must be **fully justified** (`Ctrl + J` / fill both left and right margins).
  - **Page Margins:** **1 inch (2.54 cm / 1440 twips)** on top, bottom, left, and right margins.
  - **Page Numbering:** Preliminary pages (Front Matter) use lowercase Roman numerals (`i, ii, iii...`, hidden on the Cover Page). Main body pages starting from `CHAPTER ONE` use Arabic numerals starting at `1`.
- **MS Office Heading Formats & Capitalization:**
  - **Heading 1 (Centered, Bold, 12 pt Times New Roman, ALL CAPS):** Used for preliminary page headings (`DECLARATION`, `CERTIFICATION`, `DEDICATION`, `ACKNOWLEDGEMENT`, `ABSTRACT`, `TABLE OF CONTENTS`, `LIST OF TABLES`, `LIST OF FIGURES`) and Chapter headings.
    - **Two-Line Chapter Heading Rule:** Every chapter heading must be written as two consecutive centered `Heading 1` lines using words (not digits) for the chapter number:
      ```markdown
      # CHAPTER ONE
      # INTRODUCTION
      ```
      (`CHAPTER ONE` / `INTRODUCTION`, `CHAPTER TWO` / `LITERATURE REVIEW`, `CHAPTER THREE` / `SYSTEM ANALYSIS AND DESIGN / METHODOLOGY`, `CHAPTER FOUR` / `SYSTEM IMPLEMENTATION AND TESTING / RESULTS`, `CHAPTER FIVE` / `SUMMARY, CONCLUSION AND RECOMMENDATION`).
  - **Heading 2 (Left-aligned, Bold, 12 pt Times New Roman):** Used for main section headings. Use **ALL CAPS** in Chapters 1–4 (e.g., `## 1.1 BACKGROUND OF THE STUDY`, `## 1.2 PROBLEM STATEMENT`, `## 2.1 INTRODUCTION`) and **Title Case** in Chapter 5 (`## 5.1 Summary`, `## 5.2 Conclusion`, `## 5.3 Recommendation`). Note: `## REFERENCES` at the end of the document uses `Heading 2` **centered** in **ALL CAPS**.
  - **Heading 3 (Left-aligned, Bold, 12 pt Times New Roman, Title Case):** Used for subsection headings (e.g., `### 3.2.1 Description of the Existing Systems`, `### 4.4.1 Home Page Implementation`, `### 4.5.1 Hardware Requirements`).
  - **Heading 4 (Left-aligned, Bold/Italic, 12 pt Times New Roman, Sentence/Title Case):** Used for sub-subsection headings (e.g., `#### 3.2.3.1 Functional requirements`, `#### 3.2.3.2 Non-Functional requirements`).
- **Tables and Figures Formatting & Captions:**
  - Every table and figure must be numbered sequentially by chapter (e.g., `Table 2.1`, `Figure 3.1`, `Figure 4.1`) and explicitly introduced in the text before it appears.
  - **Table Captions:** Centralized (`center`-aligned), **10 pt Times New Roman**, placed **above** the table (e.g., `Table 2.1 Summary of related works`).
  - **Figure Captions:** Centralized (`center`-aligned), **10 pt Times New Roman**, placed **below** the figure (e.g., `Figure 3.1 Use case diagram`).
  - **Caption Lines Drive the Lists:** `LIST OF TABLES` and `LIST OF FIGURES` are generated automatically from the caption lines in the chapter body. Write every caption as its own paragraph (blank line before and after), in the form `Table 2.1 Title` or `Figure 3.1 Title` (no trailing full stop, under 100 characters). Do **not** hand-write entries in the lists for tables or figures that do not exist in the body; add the real caption in the body instead.

---

## 2. Writing Standards & Academic Style

- **Voice:** Formal academic English using an impersonal voice ("the system allows...", "this study adopted..."). Use first-person singular (`I`) in the `DECLARATION` and first-person singular/plural as appropriate in the `ACKNOWLEDGEMENT`.
- **Paragraph Structure:** Write in flowing, justified paragraphs of 3 to 6 sentences. Lists are reserved for genuine enumerations (objectives, functional/non-functional requirements, hardware specs). Do not turn analysis into bullet fragments.
- **Acronyms:** Define every acronym on first use (e.g., API, REST, UML, UAT). Keep terminology strictly identical across the proposal and final report.
- **Paragraph Focus:** One idea per paragraph. Open sections longer than a page by stating what they cover.
- **Tenses by Chapter:**
  - **Chapters 1–3:** Mix present tense (describing general problems/systems) and past tense (describing what the study or previous works did).
  - **Chapter 4:** Describe the implemented system and its components in the present tense.
  - **Chapter 5:** Use past tense for what was accomplished, and present tense for conclusions and recommendations.
- **Citations (APA 7):** Use standard in-text citations: `(Sommerville, 2016)`, `Sommerville (2016)`, `(Okafor & Bello, 2021)`, or `(Adams et al., 2020)`. Every in-text citation must have a matching entry in `REFERENCES` and vice versa.
- **Traceability & Consistency:** Supervisors grade heavily on internal consistency:
  - Objectives in Section 1.3 must be directly answered in Chapter 5.
  - Every requirement in Section 3.2.3 must map to a module in Section 4.4 and a test case in Section 4.6.
  - The methodology named in Chapter 3 must be the one implemented and described in Chapter 4.

---

## 3. Integrity Rules

The finished file is submitted under a signed declaration of original work. Therefore, adhere strictly to these integrity rules:
1. **Never Invent Data:** Do not fabricate references, authors, DOIs, statistics, survey results, interview findings, benchmark numbers, screenshots, test outcomes, or user feedback.
2. **Real Related Works:** Use real, verifiable sources. Cite only what you have read or confirmed exists (check title, authors, year, venue). Prioritize peer-reviewed papers, standard textbooks, official documentation, and reputable reports.
3. **Primary Data:** If no primary data (questionnaires, interviews, usability tests) was gathered, describe the methodology and use placeholders such as `{{Insert results from ...}}`. Do not fabricate respondents or percentages.
4. **Screenshots & Tests:** Take screenshots from the real running system. If the system is not built yet, describe the implemented design in the present tense, insert figure placeholders, and set test-table Status cells to `{{Pass/Fail after testing}}`. Never state "all tests passed" without evidence.
5. **No Plagiarism:** Do not copy text verbatim from papers or websites. Paraphrase and cite properly. Short direct quotes (under ~15 words) require quotation marks and page/paragraph locators.
6. **Placeholders:** For any uncertain data or missing inputs, use clear placeholders (`{{...}}`) and flag them in hand-over notes.

---

## 4. Front Matter (Preliminary Pages)

All preliminary pages appear before `CHAPTER ONE` in the exact order below, with each section heading formatted as a centered `Heading 1` in ALL CAPS:

1. **COVER / TITLE PAGE** (Centered, Bold, ALL CAPS, 12 pt Times New Roman, Vertically Distributed Across the Full Page):
   - Do **not** bunch the cover page lines at the top of the page. Distribute the five cover blocks evenly from top margin to bottom margin using generous vertical spacing between blocks:
     1. `[PROJECT TITLE IN CAPITAL LETTERS]` (top spacing `~36 pt`, bottom spacing `~90 pt` / 5 blank lines)
     2. `BY` (centered with `~18 pt` top spacing and `~36 pt` / 2 blank lines bottom spacing)
     3. `[STUDENT’S FULL NAME IN CAPITAL LETTERS]` followed immediately on the next line by `[REGISTRATION / MATRICULATION NUMBER]` (tight spacing between name and registration number, followed by `~108 pt` / 6 blank lines bottom spacing)
     4. `SUBMITTED TO THE DEPARTMENT OF COMPUTER SCIENCE, FACULTY OF COMPUTING, NORTHWEST UNIVERSITY, KANO. IN PARTIAL FULFILMENT OF THE REQUIREMENTS FOR THE AWARD OF BACHELOR’S DEGREE IN COMPUTER SCIENCE` (followed by `~120 pt` / 7 blank lines bottom spacing)
     5. `[MONTH, YEAR]` (e.g., `DECEMBER, 2026`, positioned near the bottom margin of the cover page)
2. **DECLARATION** (`# DECLARATION`):
   - Standard wording from template:
     > I hereby declare that, this project titled “`[Project Title]`” is my original work and has been carried out by me under the supervision of my project supervisor. All sources of information used in this study have been duly acknowledged and formally referenced.
   - Leave 4–5 blank lines (`~72 pt` top spacing) above the centered signature block:
     `_________________________`
     `Student’s Signature/Date`
3. **CERTIFICATION** (`# CERTIFICATION`):
   - Standard wording from template:
     > This is to certify that this project titled “`[Project Title]`” was carried out by `[Student Name]` with the registration number `[Matric Number]` has been read and approved as meeting the requirements for the award of Bachelor’s degree in Computer Science at Northwest University, Kano.
   - Leave 4–5 blank lines (`~72 pt` top spacing) before each signature line:
     - `______________________________________________` / `[Name of Supervisor] Date` / `(Project Supervisor)`
     - `______________________________________________` / `[Name of HOD] Date` / `(Head of Department)`
4. **DEDICATION** (`# DEDICATION`):
   - 1–2 lines. Use student wording if supplied, or a standard draft ("To my parents, for...") and flag as editable.
5. **ACKNOWLEDGEMENT** (`# ACKNOWLEDGEMENT`):
   - 120–250 words. Expressions of gratitude to God/Allah, supervisor (by name), HOD, lecturers in the Department of Computer Science, Faculty of Computing, Northwest University Kano, family, and course-mates.
6. **ABSTRACT** (`# ABSTRACT`):
   - 200–300 words in a single justified paragraph, written last. Structure: background (1–2 sentences) -> problem -> aim -> method/tools -> main result -> conclusion/recommendation. No citations, no undefined abbreviations, no figures or tables. Followed by **Keywords:** with 4–6 terms on its own line.
7. **TABLE OF CONTENTS** (`# TABLE OF CONTENTS`):
   - Auto-generated hierarchy of all Preliminary Headings (`ii`, `iii`, `iv`...), Chapter Headings (`CHAPTER ONE`–`CHAPTER FIVE`), and Section/Subsection Headings (`1.1`–`5.3`, `REFERENCES`) with **dot leaders (`.......`) and right-aligned page numbers** showing the exact page where each section resides (lowercase Roman numerals for preliminary pages, Arabic numerals starting at `1` for `CHAPTER ONE` onward).
8. **LIST OF TABLES** (`# LIST OF TABLES`):
   - Lists every numbered table in the report with dot leaders and its right-aligned page number (e.g., `Table 2.1 Summary of related works ........................................ 3`).
9. **LIST OF FIGURES** (`# LIST OF FIGURES`):
   - Lists every numbered figure in the report with dot leaders and its right-aligned page number (e.g., `Figure 3.1 Use case diagram ............................................... 5`).

---

## 5. Chapter-by-Chapter Structure

### CHAPTER ONE / INTRODUCTION (2,000–3,000 words)
- Heading:
  ```markdown
  # CHAPTER ONE
  # INTRODUCTION
  ```
- **1.1 BACKGROUND OF THE STUDY (500–800 words):** Funnel from the general domain down to the specific problem area; local context (Nigeria, Kano, campus, sector) when relevant; 3–6 real citations; conclude by leading directly into the problem.
- **1.2 PROBLEM STATEMENT (200–400 words):** The concrete gap, who suffers, consequences, and why current practices are inadequate. End with the sentence motivating the proposed system.
- **1.3 AIM AND OBJECTIVES OF THE STUDY:** One aim statement ("The aim of this study is to design and implement..."). 4–6 specific objectives in a numbered list, each starting with a measurable verb (*analyse, design, implement, test, evaluate*). Keep identical to the proposal.
- **1.4 SIGNIFICANCE OF THE STUDY (150–300 words):** Benefits for users, the institution, researchers/students, and the community (one short paragraph per beneficiary group).
- **1.5 SCOPE AND LIMITATIONS (150–300 words):** What the system covers, what is explicitly out of scope, and honest limitations (time, data, devices, connectivity, budget).
- **1.6 DEFINITION OF TERMS:** 6–12 project-specific terms, each formatted as a **bold term** followed by a one-sentence definition in alphabetical order. Do not define common everyday words.

### CHAPTER TWO / LITERATURE REVIEW (3,000–4,500 words)
- Heading:
  ```markdown
  # CHAPTER TWO
  # LITERATURE REVIEW
  ```
- **2.1 INTRODUCTION (80–150 words):** Overview of chapter contents and organization.
- **2.2 REVIEW OF RELATED WORKS (1,500–2,500 words):** Organized by theme or technology (not a bare list). Review at least 5–8 real works covering: who, year, what they built/studied, methods/tools, and findings. Include brief cited conceptual background (e.g., REST API, blockchain wallet) and compare works against each other.
- **2.3 LIMITATIONS OF EXISTING SYSTEMS (250–500 words):** Synthesize weaknesses from reviewed works and current practice; each limitation must map directly to a feature of the proposed system.
- **2.4 DESCRIPTION OF THE PROPOSED SYSTEM (300–600 words):** What the system is, who uses it, main modules, and how it addresses each limitation from Section 2.3 (no low-level implementation details yet).
- **2.5 SUMMARY OF RELATED WORKS:** One introductory sentence followed by a centered 10 pt caption `Table 2.1 Summary of related works` placed **above** the table with exact columns: `S/N | Authors/year | Title | Strength | Weakness` (one row per reviewed work in Section 2.2). Optionally close with a research gap paragraph.

### CHAPTER THREE / SYSTEM ANALYSIS AND DESIGN / METHODOLOGY (3,500–5,500 words)
- Heading:
  ```markdown
  # CHAPTER THREE
  # SYSTEM ANALYSIS AND DESIGN / METHODOLOGY
  ```
- **3.1 INTRODUCTION:** Purpose of the chapter and methodology adopted. Name the process model used (e.g., Agile/Scrum, incremental, iterative prototyping, waterfall, RAD), justify it for the project, and walk through its applied phases. Must match the Software Development Plan.
- **3.2 SYSTEM ANALYSIS:**
  - **3.2.1 Description of the Existing Systems (`Heading 3`):** How tasks are currently done (manual process or existing apps) with a short workflow description.
  - **3.2.2 Problems of the Existing Systems (`Heading 3`):** Numbered or bulleted problems with explanatory sentences.
  - **3.2.3 Requirement Elicitation Techniques (`Heading 3`):** Methods used (interviews, questionnaires, observation, document/competitor analysis) and findings. If no fieldwork was conducted, rely on document and competitor analysis and the proposal.
    - **3.2.3.1 Functional requirements (`Heading 4`):** ID-numbered requirements (`FR-01 The system shall...`) grouped by module, presented in a captioned table (`ID | Requirement | Priority`).
    - **3.2.3.2 Non-Functional requirements (`Heading 4`):** ID-numbered requirements (`NFR-01 ...`) covering performance, security, usability, reliability, compatibility, and maintainability with measurable targets.
- **3.3 SYSTEM DESIGN:**
  - **3.3.1 Use Case Diagram (`Heading 3`):** Actors, use case diagram figure with centered 10 pt caption **below** the figure (`Figure 3.1 Use case diagram`), and a description table or prose.
  - **Other Subsections (`3.3.2`, `3.3.3`, etc. as `Heading 3`):** Architecture/Context diagram, Data Flow Diagrams, Activity/Flowcharts, Sequence diagrams, Class diagram, Entity-Relationship Diagram (ERD) with database schema tables (`Field | Type | Constraint`), API endpoint tables, and UI wireframes.

### CHAPTER FOUR / SYSTEM IMPLEMENTATION AND TESTING / RESULTS (3,500–6,000 words)
- Heading:
  ```markdown
  # CHAPTER FOUR
  # SYSTEM IMPLEMENTATION AND TESTING / RESULTS
  ```
- **4.1 INTRODUCTION:** Chapter overview.
- **4.2 SYSTEM DEVELOPMENT:** Carried out development approach, tools/technologies with justifications (languages, frameworks, database, hosting, version control), and sprint/iteration deliverables. Build the system with **TypeScript** and **Node.js**, the frontend with **Next.js**, and the backend/database with **Prisma ORM** (or **Mongoose**).
- **4.3 SYSTEM ARCHITECTURE:** Architecture diagram (with 10 pt centered caption below the figure), prose on layers/components, data flow, and deployment.
- **4.4 SYSTEM IMPLEMENTATION:** One `Heading 3` subsection per real module or screen (`4.4.1 Home Page Implementation`, `4.4.2 Login Page Implementation`, etc.). For each: purpose, user interaction, backend logic/endpoints/tables touched, and screenshot figure (`Figure 4.x` with 10 pt centered caption below the figure). Keep code out of the body; describe logic in prose and place essential snippets in appendices.
- **4.5 SYSTEM SPECIFICATIONS:**
  - **4.5.1 Hardware Requirements (`Heading 3`):** Minimum and recommended hardware specifications, distinguishing development from deployment/end-user environments.
  - **4.5.2 Software Requirements (`Heading 3`):** Operating systems, runtime environments, frameworks, database engine, and browser requirements.
- **4.6 SYSTEM TESTING:** Testing strategy (unit, integration, system, UAT, security) followed by a captioned test-case table (`ID | Test Case | Input/Steps | Expected Result | Actual Result | Status`) tied to FR IDs, followed by discussion of results and bugs fixed.

### CHAPTER FIVE / SUMMARY, CONCLUSION AND RECOMMENDATION (700–1,200 words)
- Heading:
  ```markdown
  # CHAPTER FIVE
  # SUMMARY, CONCLUSION AND RECOMMENDATION
  ```
- **5.1 Summary (`Heading 2`, Title Case):** Restate the problem and review each objective ("Objective one was achieved by...") referencing specific chapters. No new information.
- **5.2 Conclusion (`Heading 2`, Title Case):** What the study established, core contributions, and whether the aim was met.
- **5.3 Recommendation (`Heading 2`, Title Case):** Practical recommendations for adopters/institution, and future work (unbuilt features, scaling, integrations, further research) in 4–8 items with reasons.

---

## 6. References and Appendices

- **REFERENCES (`## REFERENCES`, Centered `Heading 2`, ALL CAPS):** APA 7 format, alphabetical by first author, hanging indent, italicized book/journal titles. Include only cited entries (aim for 10–15 real sources).
- **Appendices:** Attached after `REFERENCES` at the end of the document, designated as `# APPENDIX A` / `# [TITLE]` (e.g., interview guides, full database schema, key code listings, user manual) and referenced in-text as `(see Appendix A)`.

---

## 7. Project-Type Adjustments

Adapt Chapters 3 and 4 while maintaining core headings:
- **Web / Mobile Apps:** Include wireframes in Section 3.3, screen screenshots in Section 4.4, browser/OS/device compatibility matrix in Section 4.5, and usability test results in Section 4.6.
- **API / Backend / Database Systems:** Include ERDs, schema tables, and endpoint tables in Section 3.3; request/response samples and Postman/curl evidence in Section 4.4; load and security tests in Section 4.6.
- **AI / ML Projects:** Detail data collection/preparation, model selection, training setup (split, hyperparameters), evaluation metrics (accuracy, precision, recall, F1-score, confusion matrix) in Chapters 3 and 4; discuss limitations and bias.
- **Blockchain / Web3:** Detail contract and wallet architecture, network used (testnet/mainnet), transaction flows, gas/security considerations, and audit/testing evidence. Separate on-chain and off-chain components.
- **IoT / Embedded Systems:** Detail circuit/component lists, block diagrams, firmware flows, calibration, and field-test tables.
- **Data Analysis / Dashboards:** Detail data sources, cleaning methods, analysis techniques, visualization screenshots, and interpretation.

---

## 8. Companion Project Documentation Folder (`project-docs/`)

Write and keep strictly synchronized three companion engineering documents inside **`./project-docs`** (the CLI compiles them to `.md`, `.docx`, and `.pdf` using CSC4600 Times New Roman 12 pt formatting):

1. **Software Requirements Specification (`project-docs/SRS.md`):**
   - **1. Introduction:** Purpose, Document Conventions, Intended Audience, Product Scope, and References.
   - **2. Overall Description:** Product Perspective, Product Functions, User Classes and Characteristics (derived from the student's actual domain and `student-config.json`), Operating Environment, Design and Implementation Constraints, and Assumptions/Dependencies.
   - **3. System Features & Functional Requirements:** Detailed feature breakdowns and the complete `FR-01`–`FR-xx` table (identical to Section 3.2.3.1 of the report).
   - **4. External Interface Requirements:** User Interfaces, Hardware Interfaces, Software Interfaces, and Communications Interfaces.
   - **5. Non-Functional Requirements:** Performance, Security, Reliability, Usability, and Maintainability (`NFR-01`–`NFR-xx`, identical to Section 3.2.3.2 of the report).
   - **6. Requirement Traceability Matrix:** Mapping each `FR-xx` to its Chapter 1 Objective, Chapter 4 Implementation Module, and Chapter 4 Test Case (`TC-xx`).

2. **Software Development Plan (`project-docs/DEVELOPMENT-PLAN.md`):**
   - **1. Project Overview & Deliverables:** Project summary, scope, and primary deliverables (source code, database schema/models, SRS, Development Plan, and 5-chapter report).
   - **2. Adopted Software Process Model:** Process model chosen (matching Section 3.1 of the report, e.g., Iterative and Incremental Agile) with justification.
   - **3. Work Breakdown Structure & Sprint Schedule:** Detailed phase/sprint breakdown tailored to the project's modules and milestones.
   - **4. Resource & Technology Plan:** Hardware, software, and development stack matching `student-config.json`.
   - **5. Risk Management & Quality Assurance Plan:** Identified technical/schedule risks, mitigation strategies, and testing strategy matching Section 4.6.

3. **Project File & Architecture Explanation (`project-docs/PROJECT-OVERVIEW.md`):**
   - **1. Purpose of the Project:** Plain-language explanation of the problem solved and how the software application and academic thesis fit together.
   - **2. Repository & Application File Structure:** Annotated directory tree explaining the report workspace (`chapters/`, `chapters/src/`, `project-docs/`, `research/`, `student-config.json`, `SKILL.md`) and the actual application source tree found in the workspace.
   - **3. Module-by-Module Code & Data Flow Explanation:** Step-by-step walkthrough of how requests and data flow through the real codebase.
   - **4. Traceability to Thesis Chapters:** Quick-reference map showing where each project file/module is discussed in Chapters 1–5.