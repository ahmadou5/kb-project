"use client"

import { useState } from "react"
import { useModels } from "@/src/hooks/use-models"

export interface UseNewModelFormProps {
  onModelCreated?: (success: boolean, data: unknown) => void
}

export function UseNewModelForm({
  onModelCreated,
}: UseNewModelFormProps = {}) {
  const [form, setForm] = useState({
    model_type: "",
  })
  const { models } = useModels("list")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch("/api/predictions/train", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success && onModelCreated) {
        onModelCreated(data.success, data)
      }
      setForm({ model_type: "" })
    } catch (err) {
      console.error("Training failed:", err)
    }
  }

  return {
    form,
    handleChange,
    handleSubmit,
    models,
    isValid: form.model_type.trim().length > 0,
  }
}