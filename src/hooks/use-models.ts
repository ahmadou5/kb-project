import { useCallback, useEffect, useState } from "react"
import type { ModelMetadataRecord, ModelTypeKey } from "@/prisma"

export type Model = ModelMetadataRecord
export type ModelMetadata = ModelMetadataRecord

export interface ModelsSummary {
  total_students: number
  good_standing: number
  warning: number
  at_risk: number
}

export function useModels(action: "list" | "status" = "list") {
  const [models, setModels] = useState<ModelMetadataRecord[]>([])
  const [summary, setSummary] = useState<ModelsSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [training, setTraining] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchModels = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/predictions/train?action=${action}`, {
        credentials: "include",
      })
      if (!res.ok) throw new Error("Failed to fetch models")
      const data = await res.json()
      setModels(Array.isArray(data.data) ? data.data : data.models || [])
      setSummary(data.summary || null)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }, [action])

  useEffect(() => {
    fetchModels()
  }, [fetchModels])

  const trainModel = useCallback(
    async (modelType: ModelTypeKey) => {
      setTraining(true)
      setError(null)
      try {
        const res = await fetch("/api/predictions/train", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ model_type: modelType }),
        })
        const payload = await res.json()
        if (!res.ok) {
          throw new Error(payload.error || "Failed to train model")
        }
        if (Array.isArray(payload.data)) {
          setModels(payload.data)
        } else {
          await fetchModels()
        }
        return payload
      } catch (e) {
        setError((e as Error).message)
        throw e
      } finally {
        setTraining(false)
      }
    },
    [fetchModels]
  )

  return {
    models,
    summary,
    loading,
    training,
    error,
    refresh: fetchModels,
    trainModel,
  }
}
