import { NextResponse } from "next/server"
import prisma, { type ModelTypeKey } from "@/prisma"
import { getServerSessionUser } from "@/app/api/auth/session/route"

const MODEL_KEY_MAP: Record<string, ModelTypeKey> = {
  RANDOM_FOREST: "RANDOM_FOREST",
  "Random Forest": "RANDOM_FOREST",
  EXTRA_TREE_CLASSIFIER: "EXTRA_TREE_CLASSIFIER",
  "Extra Tree Classifier": "EXTRA_TREE_CLASSIFIER",
  LOGISTIC_REGRESSION: "LOGISTIC_REGRESSION",
  "Logistic Regression": "LOGISTIC_REGRESSION",
}

// POST /api/predictions/train - Train or retrain a model on the dataset (Staff only)
export async function POST(request: Request) {
  try {
    const sessionUser = await getServerSessionUser()
    if (!sessionUser) {
      return NextResponse.json(
        { error: "Authentication required to train models." },
        { status: 401 }
      )
    }

    if (sessionUser.role === "STUDENT") {
      return NextResponse.json(
        { error: "Only instructors and administrators can trigger model training." },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { model_type, force_retrain } = body

    const normalizedKey = model_type ? MODEL_KEY_MAP[String(model_type).trim()] : undefined

    if (!normalizedKey) {
      return NextResponse.json(
        {
          error:
            "Invalid model type specified. Choose Extra Tree Classifier, Random Forest, or Logistic Regression.",
        },
        { status: 400 }
      )
    }

    const existingData = await prisma.performanceData.count()

    if (existingData < 10 && !force_retrain) {
      return NextResponse.json(
        { error: "Insufficient training data (minimum 10 student records required)" },
        { status: 400 }
      )
    }

    const trainedModel = await prisma.modelMetadata.trainOrUpdate(
      normalizedKey,
      existingData
    )
    const allModels = await prisma.modelMetadata.findMany()

    return NextResponse.json({
      success: true,
      model_id: trainedModel.model_id,
      model_key: trainedModel.model_key,
      model_type: trainedModel.model_type,
      training_samples: trainedModel.training_samples,
      metadata_id: trainedModel.model_id,
      accuracy: trainedModel.accuracy,
      precision: trainedModel.precision,
      recall: trainedModel.recall,
      f1_score: trainedModel.f1_score,
      message: trainedModel.message,
      data: allModels,
    })
  } catch (error) {
    console.error("POST /api/predictions/train error:", error)
    return NextResponse.json(
      { error: "Internal server error during model training" },
      { status: 500 }
    )
  }
}

// GET /api/predictions/train - Retrieve trained models and evaluation metrics
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const action = searchParams.get("action")

    const [models, predictions] = await Promise.all([
      prisma.modelMetadata.findMany(),
      prisma.predictionResult.findMany(),
    ])

    const summary = {
      total_students: predictions.length,
      good_standing: predictions.filter((p) => p.risk_category === "GOOD_STANDING").length,
      warning: predictions.filter((p) => p.risk_category === "WARNING").length,
      at_risk: predictions.filter((p) => p.risk_category === "AT_RISK").length,
    }

    if (action === "list" || !action) {
      return NextResponse.json({
        success: true,
        data: models,
        summary,
      })
    }

    return NextResponse.json({
      success: true,
      data: models[0] ?? null,
      models,
      summary,
    })
  } catch (error) {
    console.error("GET /api/predictions/train error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
