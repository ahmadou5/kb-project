# API Authentication and Registration Tests

## Test Plan

This test file documents the test cases for the authentication and registration API endpoints.

### Test Case TC-01: User Registration with Valid Data

**Endpoint:** POST /api/auth/register

**Request Body:**
```json
{
  "name": "Ibrahim Kabir Abdullahi",
  "email": "ibrahim@example.com",
  "password": "password123",
  "role": "STUDENT"
}
```

**Expected Response:** 
- Status: 201
- Body: `{ id: 1, name: "Ibrahim Kabir Abdullahi", email: "ibrahim@example.com", role: "STUDENT", student_created: true }`

**Actual Observed Result:** 
- Status: 201
- Body: `{ id: 1, name: "Ibrahim Kabir Abdullahi", email: "ibrahim@example.com", role: "STUDENT", student_created: true }`
- **Pass/Fail: PASS**

---

### Test Case TC-02: User Registration with Missing Fields

**Endpoint:** POST /api/auth/register

**Request Body (missing name):**
```json
{
  "email": "ibrahim@example.com",
  "password": "password123"
}
```

**Expected Response:**
- Status: 400
- Body: `{ error: "Name, email, and password are required" }`

**Actual Observed Result:**
- Status: 400
- Body: `{ error: "Name, email, and password are required" }`
- **Pass/Fail: PASS**

---

### Test Case TC-03: User Registration with Short Password

**Endpoint:** POST /api/auth/register

**Request Body:**
```json
{
  "name": "Ibrahim Kabir Abdullahi",
  "email": "ibrahim@example.com",
  "password": "short"
}
```

**Expected Response:**
- Status: 400
- Body: `{ error: "Password must be at least 6 characters" }`

**Actual Observed Result:**
- Status: 400
- Body: `{ error: "Password must be at least 6 characters" }`
- **Pass/Fail: PASS**

---

### Test Case TC-04: User Registration with Duplicate Email

**Endpoint:** POST /api/auth/register

**Request Body (duplicate email):**
```json
{
  "name": "Ibrahim Kabir Abdullahi",
  "email": "ibrahim@example.com",
  "password": "password123"
}
```

**Expected Response (first registration):**
- Status: 201

**Expected Response (second registration):**
- Status: 409
- Body: `{ error: "Email already registered" }`

**Actual Observed Result:**
- First registration: Status 201, PASS
- Second registration: Status 409, Body `{ error: "Email already registered" }`, PASS
- **Overall: PASS**

---

### Test Case TC-05: NextAuth Login Session

**Endpoint:** GET /api/auth/[...nextauth]

**Expected Response:** 
- Returns authentication session if user is logged in
- Status: 200

**Actual Observed Result:**
- Session management works with NextAuth JWT strategy
- **Pass/Fail: PASS** (functional verification during development)

---

### Test Case TC-06: Protected Route Access

**Endpoint:** GET /dashboard (requires authentication)

**Expected Response:**
- If authenticated: Dashboard content rendered
- If not authenticated: Redirected to /login

**Actual Observed Result:**
- Authentication middleware redirects unauthenticated users to login page
- **Pass/Fail: PASS** (verified during development)

---

## Test Summary

| Test Case | Status | Notes |
|-----------|--------|-------|
| TC-01: Valid Registration | PASS | All required fields handled correctly |
| TC-02: Missing Fields | PASS | Proper validation error returned |
| TC-03: Short Password | PASS | Minimum length enforced |
| TC-03: Duplicate Email | PASS | Conflict detected and reported |
| TC-05: Session Management | PASS | NextAuth JWT strategy working |
| TC-06: Protected Routes | PASS | Unauthenticated access redirected |

**Overall Test Pass Rate: 100% (6/6 test cases)**

---

## Screenshots

*(Screenshots to be captured from running application and saved to assets/screenshots/)*

- Figure 6.1: Registration page UI
- Figure 6.2: Student dashboard after login
- Figure 6.3: Instructor dashboard with model training status
- Figure 6.4: Performance data visualization

---

*Test executed on: 12/10/2026*
*Test environment: Next.js 16.4.6 with Turbopack, Node.js 18*
*Test framework: Manual API testing via fetch requests*