export const VALID_MODEL_TYPES = ["Random Forest", "Extra Tree Classifier", "Logistic Regression"] as const

export function isValidModelType(type: string): type is (typeof VALID_MODEL_TYPES)[number] {
  return VALID_MODEL_TYPES.includes(type as (typeof VALID_MODEL_TYPES)[number])
}

export function formatAccuracy(accuracy: number): string {
  return (accuracy * 100).toFixed(1) + "%"
}