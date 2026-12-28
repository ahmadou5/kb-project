# Step 1: Project Initialization & Clean Architecture

> **Goal:** Bootstrap the codebase using TypeScript, Node.js, Next.js, Prisma ORM aligned with Chapter 3 Design and project-docs/DEVELOPMENT-PLAN.md.

Copy and paste the prompt below into your AI coding agent:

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
