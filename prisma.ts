// Stateful Data Store & ML Prediction Engine for:
// "An AI web-based student performance prediction system"
// Northwest University Kano — Department of Computer Science
// Constants are centralized in src/constants/index.ts

import {
  CONFIDENCE_MARGINS,
  FEATURE_WEIGHTS,
  INITIAL_MODELS,
  MODEL_LABELS,
  RISK_THRESHOLDS,
  SEED_COHORT,
} from "@/src/constants"

export type UserRole = "STUDENT" | "INSTRUCTOR" | "ADVISOR" | "ADMIN"
export type RiskCategory = "AT_RISK" | "WARNING" | "GOOD_STANDING"
export type YearLevel = "YEAR_1" | "YEAR_2" | "YEAR_3" | "YEAR_4" | "POSTGRADUATE"
export type EnrollmentStatus = "FULL_TIME" | "PART_TIME" | "DISTANCE_LEARNING"
export type ModelTypeKey = "RANDOM_FOREST" | "EXTRA_TREE_CLASSIFIER" | "LOGISTIC_REGRESSION"

export interface UserRecord {
  user_id: number
  name: string
  email: string
  password_hash: string
  role: UserRole
  created_at: string
  last_login: string | null
}

export interface StudentRecord {
  student_id: number
  user_id: number
  name: string
  email: string
  matric_number: string
  department: string
  year_level: YearLevel
  enrollment_status: EnrollmentStatus
  phone_number: string | null
  sponsor_support_score: number
}

export interface PerformanceDataRecord {
  data_id: number
  student_id: number
  assignment_scores: number[]
  test_results: number[]
  quiz_grades: number[]
  attendance_percentage: number
  lms_engagement_score: number
  sponsor_support_score: number
  last_updated: string
}

export interface StudyRecommendation {
  area: string
  severity: "high" | "medium" | "low"
  current_metric: string
  target_metric: string
  action: string
}

export interface PredictionResultRecord {
  result_id: number
  student_id: number
  model_type: ModelTypeKey
  model_label: string
  predicted_score: number
  risk_category: RiskCategory
  confidence_interval_lower: number
  confidence_interval_upper: number
  prediction_probability: {
    GOOD_STANDING: number
    WARNING: number
    AT_RISK: number
  }
  knowledge_gaps: string[]
  recommendations: StudyRecommendation[]
  predicted_at: string
}

export interface ClassPerformanceMetric {
  precision: number
  recall: number
  f1_score: number
}

export interface FeatureImportanceItem {
  feature: string
  key: string
  importance: number
  description: string
}

export interface ModelMetadataRecord {
  model_id: number
  model_key: ModelTypeKey
  model_type: string
  training_date: string
  accuracy: number
  precision: number
  recall: number
  f1_score: number
  training_data_size: number
  training_samples: number
  status: "trained" | "training" | "deprecated"
  message: string
  per_class_metrics: {
    AT_RISK: ClassPerformanceMetric
    WARNING: ClassPerformanceMetric
    GOOD_STANDING: ClassPerformanceMetric
  }
  feature_importance: FeatureImportanceItem[]
}

function average(values: number[]): number {
  if (!values || values.length === 0) return 0
  const sum = values.reduce((acc, v) => acc + Number(v || 0), 0)
  return Number((sum / values.length).toFixed(1))
}

export function computePredictionForPerformance(
  perf: PerformanceDataRecord,
  studentId: number,
  resultId: number,
  modelKey: ModelTypeKey = "EXTRA_TREE_CLASSIFIER"
): PredictionResultRecord {
  const assignmentAvg = average(perf.assignment_scores)
  const testAvg = average(perf.test_results)
  const quizAvg = average(perf.quiz_grades)
  const attendance = Number(perf.attendance_percentage)
  const lms = Number(perf.lms_engagement_score)
  const sponsor = Number(perf.sponsor_support_score ?? 75)

  const rawScore =
    attendance * FEATURE_WEIGHTS.attendance +
    assignmentAvg * FEATURE_WEIGHTS.assignmentAvg +
    testAvg * FEATURE_WEIGHTS.testAvg +
    lms * FEATURE_WEIGHTS.lmsEngagement +
    quizAvg * FEATURE_WEIGHTS.quizAvg +
    sponsor * FEATURE_WEIGHTS.sponsorSupport

  const predictedScore = Math.max(0, Math.min(100, Number(rawScore.toFixed(1))))

  let riskCategory: RiskCategory = "GOOD_STANDING"
  if (predictedScore < RISK_THRESHOLDS.AT_RISK_MAX) {
    riskCategory = "AT_RISK"
  } else if (predictedScore < RISK_THRESHOLDS.WARNING_MAX) {
    riskCategory = "WARNING"
  }

  const margin = CONFIDENCE_MARGINS[modelKey] ?? 2.4
  const lower = Math.max(0, Number((predictedScore - margin).toFixed(1)))
  const upper = Math.min(100, Number((predictedScore + margin).toFixed(1)))

  let probGood = 0.1
  let probWarn = 0.2
  let probRisk = 0.7

  if (riskCategory === "GOOD_STANDING") {
    probGood = Number(Math.min(0.97, 0.55 + (predictedScore - 60) * 0.011).toFixed(2))
    probWarn = Number(Math.max(0.02, (1 - probGood) * 0.78).toFixed(2))
    probRisk = Number(Math.max(0.01, 1 - probGood - probWarn).toFixed(2))
  } else if (riskCategory === "WARNING") {
    probWarn = 0.68
    probGood = Number((predictedScore >= 50 ? 0.22 : 0.12).toFixed(2))
    probRisk = Number((1 - probWarn - probGood).toFixed(2))
  } else {
    probRisk = Number(Math.min(0.96, 0.65 + (40 - predictedScore) * 0.01).toFixed(2))
    probWarn = Number(Math.max(0.03, (1 - probRisk) * 0.75).toFixed(2))
    probGood = Number(Math.max(0.01, 1 - probRisk - probWarn).toFixed(2))
  }

  const knowledgeGaps: string[] = []
  const recommendations: StudyRecommendation[] = []

  if (attendance < RISK_THRESHOLDS.MIN_ATTENDANCE_TARGET) {
    knowledgeGaps.push("Low Lecture & Lab Attendance")
    recommendations.push({
      area: "Lecture Attendance",
      severity: attendance < 55 ? "high" : "medium",
      current_metric: `${attendance.toFixed(1)}%`,
      target_metric: "85.0%+",
      action:
        "Attend all scheduled CSC lectures and practical lab sessions; meet with course level advisor to resolve attendance barriers.",
    })
  }

  if (assignmentAvg < 60) {
    knowledgeGaps.push("Continuous Assessment Assignments")
    recommendations.push({
      area: "Coursework & Assignments",
      severity: assignmentAvg < 45 ? "high" : "medium",
      current_metric: `${assignmentAvg.toFixed(1)}% avg`,
      target_metric: "70.0%+ avg",
      action:
        "Join the departmental peer tutorial group and submit weekly practice problem sets before deadline.",
    })
  }

  if (testAvg < 60) {
    knowledgeGaps.push("Mid-Semester Test Mastery")
    recommendations.push({
      area: "Test & Exam Preparation",
      severity: testAvg < 45 ? "high" : "medium",
      current_metric: `${testAvg.toFixed(1)}% avg`,
      target_metric: "65.0%+ avg",
      action:
        "Complete past CSC examination papers under timed conditions and review marking schemes with the course lecturer.",
    })
  }

  if (lms < 60) {
    knowledgeGaps.push("Digital LMS Resource Engagement")
    recommendations.push({
      area: "LMS Portal Engagement",
      severity: lms < 45 ? "high" : "low",
      current_metric: `${lms.toFixed(1)} / 100`,
      target_metric: "75.0 / 100",
      action:
        "Download weekly lecture notes on the university LMS, participate in course discussion boards, and complete practice quizzes.",
    })
  }

  if (quizAvg < 60) {
    knowledgeGaps.push("Short-Cycle Concept Retention (Quizzes)")
    recommendations.push({
      area: "Weekly Quiz Retention",
      severity: quizAvg < 45 ? "high" : "low",
      current_metric: `${quizAvg.toFixed(1)}% avg`,
      target_metric: "70.0%+ avg",
      action:
        "Dedicate 45 minutes after each lecture to active recall flashcards covering core algorithms and systems concepts.",
    })
  }

  if (recommendations.length === 0) {
    recommendations.push(
      {
        area: "Advanced Academic Enrichment & Research",
        severity: "low",
        current_metric: `${predictedScore.toFixed(1)}% predicted`,
        target_metric: "Maintain 85.0%+",
        action:
          "Maintain current study cadence, explore CSC4600 advanced electives, and prepare for final-year research defense.",
      },
      {
        area: "Peer Mentorship & Assessment Consistency",
        severity: "low",
        current_metric: `${attendance.toFixed(1)}% attendance`,
        target_metric: "90.0%+ attendance",
        action:
          "Sustain high continuous assessment scores across remaining quizzes and mentor peers in departmental tutorial groups.",
      }
    )
  } else if (recommendations.length === 1) {
    recommendations.push({
      area: "Structured Weekly Revision Schedule",
      severity: "medium",
      current_metric: `${predictedScore.toFixed(1)}% predicted`,
      target_metric: "70.0%+ target",
      action:
        "Allocate 6 hours weekly to structured problem-solving across core Computer Science modules and consult the course advisor.",
    })
  }

  return {
    result_id: resultId,
    student_id: studentId,
    model_type: modelKey,
    model_label: MODEL_LABELS[modelKey],
    predicted_score: predictedScore,
    risk_category: riskCategory,
    confidence_interval_lower: lower,
    confidence_interval_upper: upper,
    prediction_probability: {
      GOOD_STANDING: probGood,
      WARNING: probWarn,
      AT_RISK: probRisk,
    },
    knowledge_gaps: knowledgeGaps,
    recommendations,
    predicted_at: new Date().toISOString(),
  }
}

interface StoreState {
  users: UserRecord[]
  students: StudentRecord[]
  performanceData: PerformanceDataRecord[]
  predictionResults: PredictionResultRecord[]
  modelMetadata: ModelMetadataRecord[]
}

function createInitialStore(): StoreState {
  const users: UserRecord[] = [
    {
      user_id: 100,
      name: "Dr Abubakar Ado Rogo",
      email: "abubakar.rogo@nwu.edu.ng",
      password_hash: "$2b$12$demoInstructorHashNWUKano2026",
      role: "INSTRUCTOR",
      created_at: "2026-09-01T08:00:00.000Z",
      last_login: "2026-11-18T09:00:00.000Z",
    },
    {
      user_id: 101,
      name: "Prof. Mahmud Sani (HOD)",
      email: "hod.csc@nwu.edu.ng",
      password_hash: "$2b$12$demoAdminHashNWUKano2026",
      role: "ADMIN",
      created_at: "2026-09-01T08:00:00.000Z",
      last_login: "2026-11-18T09:00:00.000Z",
    },
  ]

  const students: StudentRecord[] = []
  const performanceData: PerformanceDataRecord[] = []
  const predictionResults: PredictionResultRecord[] = []

  for (const item of SEED_COHORT) {
    users.push({
      user_id: item.student_id,
      name: item.name,
      email: item.email,
      password_hash: "$2b$12$demoStudentHashNWUKano2026",
      role: "STUDENT",
      created_at: "2026-09-10T10:00:00.000Z",
      last_login: "2026-11-18T08:30:00.000Z",
    })

    students.push({
      student_id: item.student_id,
      user_id: item.student_id,
      name: item.name,
      email: item.email,
      matric_number: item.matric_number,
      department: item.department,
      year_level: item.year_level,
      enrollment_status: "FULL_TIME",
      phone_number: item.phone_number,
      sponsor_support_score: item.sponsor_support_score,
    })

    const perfRecord: PerformanceDataRecord = {
      data_id: item.student_id,
      student_id: item.student_id,
      assignment_scores: item.assignment_scores,
      test_results: item.test_results,
      quiz_grades: item.quiz_grades,
      attendance_percentage: item.attendance_percentage,
      lms_engagement_score: item.lms_engagement_score,
      sponsor_support_score: item.sponsor_support_score,
      last_updated: "2026-11-17T15:30:00.000Z",
    }

    performanceData.push(perfRecord)
    predictionResults.push(
      computePredictionForPerformance(
        perfRecord,
        item.student_id,
        item.student_id,
        "EXTRA_TREE_CLASSIFIER"
      )
    )
  }

  return {
    users,
    students,
    performanceData,
    predictionResults,
    modelMetadata: structuredClone(INITIAL_MODELS),
  }
}

const globalForStore = globalThis as unknown as { __nwuPredictionStoreV3?: StoreState }

function getStore(): StoreState {
  if (!globalForStore.__nwuPredictionStoreV3) {
    globalForStore.__nwuPredictionStoreV3 = createInitialStore()
  }
  return globalForStore.__nwuPredictionStoreV3
}

export const prisma = {
  users: {
    findUnique: async (args?: { where?: { email?: string; user_id?: number } }) => {
      const store = getStore()
      if (args?.where?.email) {
        return (
          store.users.find(
            (u) => u.email.toLowerCase() === args.where!.email!.toLowerCase()
          ) ?? null
        )
      }
      if (args?.where?.user_id !== undefined) {
        return store.users.find((u) => u.user_id === Number(args.where!.user_id)) ?? null
      }
      return null
    },
    findFirst: async (args?: { where?: { email?: string; user_id?: number } }) => {
      return prisma.users.findUnique(args)
    },
    create: async (args: { data: Partial<UserRecord> & { name: string; email: string } }) => {
      const store = getStore()
      const nextId =
        store.users.reduce((max, u) => Math.max(max, u.user_id), 0) + 1
      const newUser: UserRecord = {
        user_id: nextId,
        name: args.data.name,
        email: args.data.email,
        password_hash: args.data.password_hash || "$2b$12$hashed",
        role: (args.data.role as UserRole) || "STUDENT",
        created_at: new Date().toISOString(),
        last_login: new Date().toISOString(),
      }
      store.users.push(newUser)
      return newUser
    },
  },
  students: {
    findMany: async () => {
      return getStore().students
    },
    findUnique: async (args?: { where?: { student_id?: number; matric_number?: string; user_id?: number } }) => {
      const store = getStore()
      if (args?.where?.student_id !== undefined) {
        return store.students.find((s) => s.student_id === Number(args.where!.student_id)) ?? null
      }
      if (args?.where?.matric_number) {
        return (
          store.students.find(
            (s) => s.matric_number.toUpperCase() === args.where!.matric_number!.toUpperCase()
          ) ?? null
        )
      }
      if (args?.where?.user_id !== undefined) {
        return store.students.find((s) => s.user_id === Number(args.where!.user_id)) ?? null
      }
      return null
    },
    create: async (args: {
      data: Partial<StudentRecord> & {
        user_id: number
        name: string
        email: string
        matric_number: string
      }
    }) => {
      const store = getStore()
      const nextStudentId =
        store.students.reduce((max, s) => Math.max(max, s.student_id), 0) + 1
      const student: StudentRecord = {
        student_id: nextStudentId,
        user_id: args.data.user_id,
        name: args.data.name,
        email: args.data.email,
        matric_number: args.data.matric_number.toUpperCase(),
        department: args.data.department || "Computer Science",
        year_level: args.data.year_level || "YEAR_4",
        enrollment_status: args.data.enrollment_status || "FULL_TIME",
        phone_number: args.data.phone_number || null,
        sponsor_support_score: args.data.sponsor_support_score ?? 75,
      }
      store.students.push(student)

      const defaultPerf: PerformanceDataRecord = {
        data_id: nextStudentId,
        student_id: nextStudentId,
        assignment_scores: [70, 72, 75],
        test_results: [68, 72],
        quiz_grades: [70, 74, 72],
        attendance_percentage: 80,
        lms_engagement_score: 75,
        sponsor_support_score: student.sponsor_support_score,
        last_updated: new Date().toISOString(),
      }
      store.performanceData.push(defaultPerf)
      store.predictionResults.push(
        computePredictionForPerformance(defaultPerf, nextStudentId, nextStudentId)
      )

      return student
    },
  },
  performanceData: {
    count: async () => {
      return getStore().performanceData.length
    },
    findMany: async () => {
      return getStore().performanceData
    },
    findUnique: async (args?: { where?: { student_id?: number; data_id?: number } }) => {
      const store = getStore()
      if (args?.where?.student_id !== undefined) {
        return (
          store.performanceData.find(
            (p) => p.student_id === Number(args.where!.student_id)
          ) ?? null
        )
      }
      if (args?.where?.data_id !== undefined) {
        return (
          store.performanceData.find(
            (p) => p.data_id === Number(args.where!.data_id)
          ) ?? null
        )
      }
      return null
    },
    upsertForStudent: async (input: {
      student_id: number
      assignment_scores: number[]
      test_results: number[]
      quiz_grades: number[]
      attendance_percentage: number
      lms_engagement_score: number
      sponsor_support_score?: number
    }) => {
      const store = getStore()
      const existingIdx = store.performanceData.findIndex(
        (p) => p.student_id === Number(input.student_id)
      )
      const existing = existingIdx >= 0 ? store.performanceData[existingIdx] : null

      const updated: PerformanceDataRecord = {
        data_id: existing
          ? existing.data_id
          : store.performanceData.reduce((m, p) => Math.max(m, p.data_id), 0) + 1,
        student_id: Number(input.student_id),
        assignment_scores: input.assignment_scores,
        test_results: input.test_results,
        quiz_grades: input.quiz_grades,
        attendance_percentage: Number(input.attendance_percentage),
        lms_engagement_score: Number(input.lms_engagement_score),
        sponsor_support_score:
          input.sponsor_support_score ?? existing?.sponsor_support_score ?? 75,
        last_updated: new Date().toISOString(),
      }

      if (existingIdx >= 0) {
        store.performanceData[existingIdx] = updated
      } else {
        store.performanceData.push(updated)
      }

      const predIdx = store.predictionResults.findIndex(
        (r) => r.student_id === Number(input.student_id)
      )
      const newPrediction = computePredictionForPerformance(
        updated,
        Number(input.student_id),
        predIdx >= 0 ? store.predictionResults[predIdx].result_id : store.predictionResults.length + 1
      )

      if (predIdx >= 0) {
        store.predictionResults[predIdx] = newPrediction
      } else {
        store.predictionResults.push(newPrediction)
      }

      return { performance: updated, prediction: newPrediction }
    },
  },
  predictionResult: {
    findMany: async () => {
      return getStore().predictionResults
    },
    findByStudentId: async (studentId: number) => {
      return (
        getStore().predictionResults.find((r) => r.student_id === Number(studentId)) ??
        null
      )
    },
    recomputeAll: async (modelKey: ModelTypeKey) => {
      const store = getStore()
      store.predictionResults = store.performanceData.map((perf, idx) =>
        computePredictionForPerformance(perf, perf.student_id, idx + 1, modelKey)
      )
      return store.predictionResults
    },
  },
  modelMetadata: {
    findMany: async () => {
      return getStore().modelMetadata
    },
    findUnique: async (args?: { where?: { model_id?: number; model_key?: ModelTypeKey } }) => {
      const store = getStore()
      if (args?.where?.model_id !== undefined) {
        return (
          store.modelMetadata.find((m) => m.model_id === Number(args.where!.model_id)) ??
          null
        )
      }
      if (args?.where?.model_key) {
        return (
          store.modelMetadata.find((m) => m.model_key === args.where!.model_key) ??
          null
        )
      }
      return store.modelMetadata[0] ?? null
    },
    trainOrUpdate: async (modelKey: ModelTypeKey, sampleCount: number) => {
      const store = getStore()
      const idx = store.modelMetadata.findIndex((m) => m.model_key === modelKey)
      const now = new Date().toISOString()
      const effectiveSamples = Math.max(
        RISK_THRESHOLDS.HISTORICAL_SAMPLE_BASELINE,
        sampleCount
      )

      if (idx >= 0) {
        const updated: ModelMetadataRecord = {
          ...store.modelMetadata[idx],
          training_date: now,
          training_data_size: effectiveSamples,
          training_samples: effectiveSamples,
          status: "trained",
        }
        store.modelMetadata[idx] = updated
        await prisma.predictionResult.recomputeAll(modelKey)
        return updated
      }

      return store.modelMetadata[0]
    },
  },
}

export default prisma
