// NUC 5.0 CGPA & 30% CA / 70% Exam Calculation Helpers (Northwest University Kano)

export interface NucGradeInfo {
  letter: "A" | "B" | "C" | "D" | "E" | "F"
  gradePoint: number
  classification: string
  caOutOf30: number
  examNeededForPass: number // To hit 40% (avoid carryover F)
  examNeededForGood: number // To hit 60% (B — Second Class Upper)
  examNeededForA: number // To hit 70% (A — First Class)
}

export function computeNucGradeInfo(
  predictedScore: number,
  caAveragePct: number
): NucGradeInfo {
  const score = Math.max(0, Math.min(100, Number(predictedScore || 0)))
  const caPct = Math.max(0, Math.min(100, Number(caAveragePct || 0)))
  const caOutOf30 = Number(((caPct / 100) * 30).toFixed(1))

  let letter: NucGradeInfo["letter"] = "F"
  let gradePoint = 0.0
  let classification = "Fail / Carryover Risk"

  if (score >= 70) {
    letter = "A"
    gradePoint = 5.0
    classification = "First Class Band"
  } else if (score >= 60) {
    letter = "B"
    gradePoint = 4.0
    classification = "Second Class Upper"
  } else if (score >= 50) {
    letter = "C"
    gradePoint = 3.0
    classification = "Second Class Lower"
  } else if (score >= 45) {
    letter = "D"
    gradePoint = 2.0
    classification = "Third Class Band"
  } else if (score >= 40) {
    letter = "E"
    gradePoint = 1.0
    classification = "Pass / Probation Risk"
  }

  return {
    letter,
    gradePoint,
    classification,
    caOutOf30,
    examNeededForPass: Math.max(0, Number((40 - caOutOf30).toFixed(1))),
    examNeededForGood: Math.max(0, Number((60 - caOutOf30).toFixed(1))),
    examNeededForA: Math.max(0, Number((70 - caOutOf30).toFixed(1))),
  }
}

