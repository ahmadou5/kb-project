# Step 3: Authentication, Security & Role-Based Access Control

> **Goal:** Implement secure user registration, login, password hashing, and role guards matching SRS User Classes and security NFRs.

Copy and paste the prompt below into your AI coding agent:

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
