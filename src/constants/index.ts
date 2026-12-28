import type {
  ModelMetadataRecord,
  ModelTypeKey,
  UserRole,
  YearLevel,
} from "@/prisma"

// ============================================================
// 1. PROJECT & INSTITUTION METADATA
// ============================================================

export const APP_NAME = "NWU Predict"
export const APP_FULL_TITLE =
  "An AI Web-Based Student Performance Prediction System"

export const PROJECT_METADATA = {
  studentName: "Ibrahim Kabir Abdullahi",
  matricNumber: "UG22CSC2099",
  department: "Computer Science",
  faculty: "Faculty of Computing",
  university: "Northwest University Kano",
  supervisor: "Dr Abubakar Ado Rogo",
  courseCode: "CSC4600",
  reportDate: "December 2026",
} as const

export const DEFAULT_STUDENT_ID = "1"

// ============================================================
// 2. DEMO & INSTITUTIONAL CREDENTIALS (FR-01 / FR-10)
// ============================================================

export interface DemoAccount {
  id: number
  student_id?: number
  name: string
  email: string
  password: string
  role: UserRole
  badge: string
  defaultRedirect: string
}

export const DEMO_ACCOUNTS: Record<"STUDENT" | "INSTRUCTOR" | "ADMIN", DemoAccount> = {
  STUDENT: {
    id: 1,
    student_id: 1,
    name: "Ibrahim Kabir Abdullahi",
    email: "ibrahim.kabir@nwu.edu.ng",
    password: "password123",
    role: "STUDENT",
    badge: "UG22CSC2099 · 400L CSC",
    defaultRedirect: "/student",
  },
  INSTRUCTOR: {
    id: 100,
    name: "Dr Abubakar Ado Rogo",
    email: "abubakar.rogo@nwu.edu.ng",
    password: "password123",
    role: "INSTRUCTOR",
    badge: "Project Supervisor · CSC Dept",
    defaultRedirect: "/instructor",
  },
  ADMIN: {
    id: 101,
    name: "Prof. Mahmud Sani (HOD)",
    email: "hod.csc@nwu.edu.ng",
    password: "password123",
    role: "ADMIN",
    badge: "Head of Department · Admin",
    defaultRedirect: "/dashboard",
  },
}

// Role hierarchy from Chapter 4 Section 4.2.1:
// STUDENT (1) < INSTRUCTOR (2) < ADVISOR (3) < ADMIN (4)
export const ROLE_HIERARCHY: Record<UserRole, number> = {
  STUDENT: 1,
  INSTRUCTOR: 2,
  ADVISOR: 3,
  ADMIN: 4,
}

// ============================================================
// 3. ACADEMIC RISK CLASSIFICATION & FEATURE WEIGHTS (FR-04 / FR-05)
// ============================================================

export const RISK_THRESHOLDS = {
  AT_RISK_MAX: 40, // Score < 40 -> AT_RISK
  WARNING_MAX: 60, // Score 40 - 59.9 -> WARNING, >= 60 -> GOOD_STANDING
  MIN_ATTENDANCE_TARGET: 75.0,
  MIN_TRAINING_SAMPLES: 10,
  HISTORICAL_SAMPLE_BASELINE: 240,
} as const

export const FEATURE_WEIGHTS = {
  attendance: 0.28,
  assignmentAvg: 0.2,
  testAvg: 0.2,
  lmsEngagement: 0.14,
  quizAvg: 0.1,
  sponsorSupport: 0.08,
} as const

export const CONFIDENCE_MARGINS: Record<ModelTypeKey, number> = {
  EXTRA_TREE_CLASSIFIER: 2.4,
  RANDOM_FOREST: 3.5,
  LOGISTIC_REGRESSION: 4.8,
}

// ============================================================
// 4. DEPARTMENTS, LEVELS & NAVIGATION
// ============================================================

export const DEPARTMENTS = [
  { value: "Computer Science", label: "Computer Science" },
  { value: "Software Engineering", label: "Software Engineering" },
  { value: "Cyber Security", label: "Cyber Security" },
  { value: "Information Technology", label: "Information Technology" },
] as const

export const YEAR_LEVEL_OPTIONS = [
  { value: "YEAR_1", label: "Year 1 (100 Level)" },
  { value: "YEAR_2", label: "Year 2 (200 Level)" },
  { value: "YEAR_3", label: "Year 3 (300 Level)" },
  { value: "YEAR_4", label: "Year 4 (400 Level)" },
] as const

export const NAV_LINKS = [
  { href: "/", label: "Overview", minRole: null },
  { href: "/dashboard", label: "Model Evaluation", minRole: "STUDENT" as UserRole },
  { href: "/instructor", label: "Instructor Portal", minRole: "INSTRUCTOR" as UserRole },
  { href: "/student", label: "Student Portal", minRole: "STUDENT" as UserRole },
] as const

// ============================================================
// 5. MACHINE LEARNING MODELS & BENCHMARKS (CHAPTER 4 SECTION 4.4)
// ============================================================

export const VALID_MODEL_TYPES = [
  "Random Forest",
  "Extra Tree Classifier",
  "Logistic Regression",
] as const

export const MODEL_ACCURACY_MAP: Record<string, number> = {
  "Extra Tree Classifier": 0.995,
  "Random Forest": 0.95,
  "Logistic Regression": 0.908,
}

export const MODEL_LABELS: Record<ModelTypeKey, string> = {
  EXTRA_TREE_CLASSIFIER: "Extra Tree Classifier",
  RANDOM_FOREST: "Random Forest",
  LOGISTIC_REGRESSION: "Logistic Regression",
}

export const INITIAL_MODELS: ModelMetadataRecord[] = [
  {
    model_id: 1,
    model_key: "EXTRA_TREE_CLASSIFIER",
    model_type: "Extra Tree Classifier",
    training_date: "2026-11-15T09:30:00.000Z",
    accuracy: 0.995,
    precision: 0.991,
    recall: 0.993,
    f1_score: 0.992,
    training_data_size: 240,
    training_samples: 240,
    status: "trained",
    message:
      "Primary production classifier — highest accuracy (99.5%) across all three risk tiers.",
    per_class_metrics: {
      AT_RISK: { precision: 0.989, recall: 0.991, f1_score: 0.99 },
      WARNING: { precision: 0.992, recall: 0.994, f1_score: 0.993 },
      GOOD_STANDING: { precision: 0.997, recall: 0.995, f1_score: 0.996 },
    },
    feature_importance: [
      {
        feature: "Attendance Percentage",
        key: "attendance_percentage",
        importance: 0.312,
        description:
          "Primary early warning signal correlated with lecture and lab participation.",
      },
      {
        feature: "Sponsor Support Quality",
        key: "sponsor_support",
        importance: 0.205,
        description:
          "Financial and family stability indicator affecting study continuity.",
      },
      {
        feature: "Assignment Average Score",
        key: "assignment_avg",
        importance: 0.188,
        description:
          "Continuous assessment coursework consistency across the semester.",
      },
      {
        feature: "LMS Engagement Score",
        key: "lms_engagement_score",
        importance: 0.156,
        description:
          "Digital interaction frequency with course materials and online modules.",
      },
      {
        feature: "Quiz Grade Average",
        key: "quiz_avg",
        importance: 0.124,
        description:
          "Short-cycle concept mastery from bi-weekly in-class assessments.",
      },
    ],
  },
  {
    model_id: 2,
    model_key: "RANDOM_FOREST",
    model_type: "Random Forest",
    training_date: "2026-11-15T09:25:00.000Z",
    accuracy: 0.95,
    precision: 0.947,
    recall: 0.938,
    f1_score: 0.942,
    training_data_size: 240,
    training_samples: 240,
    status: "trained",
    message:
      "Ensemble bagging classifier — strong generalization (95.0% accuracy) on continuous assessment features.",
    per_class_metrics: {
      AT_RISK: { precision: 0.932, recall: 0.945, f1_score: 0.938 },
      WARNING: { precision: 0.941, recall: 0.928, f1_score: 0.934 },
      GOOD_STANDING: { precision: 0.958, recall: 0.932, f1_score: 0.945 },
    },
    feature_importance: [
      {
        feature: "Attendance Percentage",
        key: "attendance_percentage",
        importance: 0.285,
        description:
          "Most influential predictor across decision trees in the ensemble.",
      },
      {
        feature: "Sponsor Support Quality",
        key: "sponsor_support",
        importance: 0.198,
        description: "Second strongest split criterion for student retention.",
      },
      {
        feature: "Assignment Average Score",
        key: "assignment_avg",
        importance: 0.172,
        description: "Direct measure of practical coursework completion.",
      },
      {
        feature: "LMS Engagement Score",
        key: "lms_engagement_score",
        importance: 0.089,
        description: "Online portal activity and resource utilization.",
      },
      {
        feature: "Year Level",
        key: "year_level",
        importance: 0.054,
        description: "Academic progression stage (100L–400L).",
      },
    ],
  },
  {
    model_id: 3,
    model_key: "LOGISTIC_REGRESSION",
    model_type: "Logistic Regression",
    training_date: "2026-11-15T09:20:00.000Z",
    accuracy: 0.908,
    precision: 0.902,
    recall: 0.895,
    f1_score: 0.898,
    training_data_size: 240,
    training_samples: 240,
    status: "trained",
    message:
      "Baseline interpretable linear classifier — 90.8% accuracy with transparent feature odds ratios.",
    per_class_metrics: {
      AT_RISK: { precision: 0.891, recall: 0.902, f1_score: 0.896 },
      WARNING: { precision: 0.899, recall: 0.887, f1_score: 0.893 },
      GOOD_STANDING: { precision: 0.915, recall: 0.901, f1_score: 0.908 },
    },
    feature_importance: [
      {
        feature: "Attendance Percentage",
        key: "attendance_percentage",
        importance: 0.264,
        description: "Highest positive linear log-odds coefficient.",
      },
      {
        feature: "Assignment Average Score",
        key: "assignment_avg",
        importance: 0.215,
        description: "Strong linear correlation with final examination grade.",
      },
      {
        feature: "Sponsor Support Quality",
        key: "sponsor_support",
        importance: 0.184,
        description: "Socioeconomic stability weight.",
      },
      {
        feature: "LMS Engagement Score",
        key: "lms_engagement_score",
        importance: 0.142,
        description: "Digital coursework participation weight.",
      },
      {
        feature: "Quiz Grade Average",
        key: "quiz_avg",
        importance: 0.115,
        description: "In-class continuous assessment weight.",
      },
    ],
  },
]

// ============================================================
// 6. SEEDED STUDENT COHORT DATA (NORTHWEST UNIVERSITY KANO)
// ============================================================

export interface SeedStudentInput {
  student_id: number
  name: string
  email: string
  matric_number: string
  department: string
  year_level: YearLevel
  phone_number: string
  assignment_scores: number[]
  test_results: number[]
  quiz_grades: number[]
  attendance_percentage: number
  lms_engagement_score: number
  sponsor_support_score: number
}

export const SEED_COHORT: SeedStudentInput[] = [
  {
    student_id: 1,
    name: "Ibrahim Kabir Abdullahi",
    email: "ibrahim.kabir@nwu.edu.ng",
    matric_number: "UG22CSC2099",
    department: "Computer Science",
    year_level: "YEAR_4",
    phone_number: "+234 803 412 2099",
    assignment_scores: [86, 90, 84, 88],
    test_results: [82, 85, 88],
    quiz_grades: [85, 80, 90, 87],
    attendance_percentage: 92.5,
    lms_engagement_score: 88.0,
    sponsor_support_score: 90.0,
  },
  {
    student_id: 2,
    name: "Amina Yusuf Danbatta",
    email: "amina.yusuf@nwu.edu.ng",
    matric_number: "UG22CSC2014",
    department: "Computer Science",
    year_level: "YEAR_4",
    phone_number: "+234 806 519 2014",
    assignment_scores: [54, 48, 52, 50],
    test_results: [46, 51, 49],
    quiz_grades: [50, 45, 52, 48],
    attendance_percentage: 58.0,
    lms_engagement_score: 52.5,
    sponsor_support_score: 60.0,
  },
  {
    student_id: 3,
    name: "Musa Sani Fagge",
    email: "musa.fagge@nwu.edu.ng",
    matric_number: "UG23CSC1042",
    department: "Computer Science",
    year_level: "YEAR_3",
    phone_number: "+234 703 882 1042",
    assignment_scores: [32, 28, 35, 30],
    test_results: [30, 34, 29],
    quiz_grades: [35, 25, 30, 32],
    attendance_percentage: 38.5,
    lms_engagement_score: 31.0,
    sponsor_support_score: 42.0,
  },
  {
    student_id: 4,
    name: "Zainab Lawal Gwale",
    email: "zainab.lawal@nwu.edu.ng",
    matric_number: "UG22CSC2045",
    department: "Computer Science",
    year_level: "YEAR_4",
    phone_number: "+234 809 331 2045",
    assignment_scores: [78, 82, 80, 76],
    test_results: [74, 79, 77],
    quiz_grades: [80, 75, 78, 82],
    attendance_percentage: 86.0,
    lms_engagement_score: 81.5,
    sponsor_support_score: 84.0,
  },
  {
    student_id: 5,
    name: "Usman Bello Tarauni",
    email: "usman.bello@nwu.edu.ng",
    matric_number: "UG23SWE1018",
    department: "Software Engineering",
    year_level: "YEAR_3",
    phone_number: "+234 812 640 1018",
    assignment_scores: [35, 38, 30, 33],
    test_results: [32, 36, 31],
    quiz_grades: [28, 34, 30, 35],
    attendance_percentage: 41.0,
    lms_engagement_score: 29.5,
    sponsor_support_score: 38.0,
  },
  {
    student_id: 6,
    name: "Fatima Binta Rabiu",
    email: "fatima.rabiu@nwu.edu.ng",
    matric_number: "UG22CYB2008",
    department: "Cyber Security",
    year_level: "YEAR_4",
    phone_number: "+234 802 715 2008",
    assignment_scores: [91, 94, 89, 92],
    test_results: [88, 91, 90],
    quiz_grades: [92, 95, 88, 90],
    attendance_percentage: 95.0,
    lms_engagement_score: 93.0,
    sponsor_support_score: 92.0,
  },
  {
    student_id: 7,
    name: "Sadiq Abubakar Nasarawa",
    email: "sadiq.abubakar@nwu.edu.ng",
    matric_number: "UG24CSC1105",
    department: "Computer Science",
    year_level: "YEAR_2",
    phone_number: "+234 814 209 1105",
    assignment_scores: [49, 55, 47, 51],
    test_results: [48, 52, 45],
    quiz_grades: [51, 46, 49, 50],
    attendance_percentage: 54.5,
    lms_engagement_score: 48.0,
    sponsor_support_score: 55.0,
  },
  {
    student_id: 8,
    name: "Hauwa Aliyu Kumbotso",
    email: "hauwa.aliyu@nwu.edu.ng",
    matric_number: "UG23IFT1031",
    department: "Information Technology",
    year_level: "YEAR_3",
    phone_number: "+234 805 901 1031",
    assignment_scores: [72, 68, 75, 70],
    test_results: [69, 73, 71],
    quiz_grades: [74, 70, 68, 72],
    attendance_percentage: 79.0,
    lms_engagement_score: 74.0,
    sponsor_support_score: 76.0,
  },
  {
    student_id: 9,
    name: "Bashir Garba Dala",
    email: "bashir.garba@nwu.edu.ng",
    matric_number: "UG24CSC1088",
    department: "Computer Science",
    year_level: "YEAR_2",
    phone_number: "+234 706 443 1088",
    assignment_scores: [25, 31, 29, 27],
    test_results: [28, 24, 30],
    quiz_grades: [22, 30, 26, 28],
    attendance_percentage: 33.0,
    lms_engagement_score: 24.5,
    sponsor_support_score: 35.0,
  },
  {
    student_id: 10,
    name: "Khadija Suleiman Kano",
    email: "khadija.suleiman@nwu.edu.ng",
    matric_number: "UG22CSC2077",
    department: "Computer Science",
    year_level: "YEAR_4",
    phone_number: "+234 803 778 2077",
    assignment_scores: [81, 84, 79, 85],
    test_results: [80, 78, 83],
    quiz_grades: [82, 85, 79, 81],
    attendance_percentage: 89.0,
    lms_engagement_score: 84.5,
    sponsor_support_score: 85.0,
  },
  {
    student_id: 11,
    name: "Aliyu Mustapha Bichi",
    email: "aliyu.mustapha@nwu.edu.ng",
    matric_number: "UG25CSC1012",
    department: "Computer Science",
    year_level: "YEAR_1",
    phone_number: "+234 816 312 1012",
    assignment_scores: [58, 52, 55, 54],
    test_results: [50, 54, 53],
    quiz_grades: [56, 51, 54, 52],
    attendance_percentage: 61.0,
    lms_engagement_score: 55.0,
    sponsor_support_score: 58.0,
  },
  {
    student_id: 12,
    name: "Maryam Ado Rogo",
    email: "maryam.rogo@nwu.edu.ng",
    matric_number: "UG23SWE1004",
    department: "Software Engineering",
    year_level: "YEAR_3",
    phone_number: "+234 808 119 1004",
    assignment_scores: [88, 85, 90, 87],
    test_results: [84, 86, 89],
    quiz_grades: [86, 88, 84, 89],
    attendance_percentage: 91.0,
    lms_engagement_score: 87.5,
    sponsor_support_score: 88.0,
  },
]
