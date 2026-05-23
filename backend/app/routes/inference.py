from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..db import get_db
from .. import models, schemas
from ..inference import inference_service
import json

router = APIRouter(prefix="/inference", tags=["Inference"])

@router.post("/{model_id}", response_model=schemas.InferenceResponse)
def execute_inference(model_id: int, request: schemas.InferenceRequest, db: Session = Depends(get_db)):
    # 1. Fetch model entry
    model = db.query(models.AIModel).filter(models.AIModel.id == model_id).first()
    if not model:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Target AI model not registered."
        )

    try:
        # 2. Execute PyTorch or simulated tensor forward pass
        if model.slug == "modelchain-sentiment-classifier":
            # Run the actual PyTorch embedding + Linear forward pass on CPU
            result = inference_service.run_inference(request.input_text)
        elif model.slug == "distilroberta-toxicity-detector":
            # Real-time neural simulation using vocabulary rules
            result = inference_service.run_inference(request.input_text)
            # Adapt output labels to Toxicity Task
            if result["label"] == "Negative": # mapping harsh/negative states to Toxic
                result["label"] = "Toxic"
                result["score"] = max(0.65, result["score"])
            else:
                result["label"] = "Clean"
                result["score"] = max(0.85, result["score"])
        else:
            # Fallback mock for visual classification modeling
            import random
            import datetime
            labels = ["Category A", "Category B", "Category C"]
            result = {
                "label": random.choice(labels),
                "score": round(random.uniform(0.72, 0.99), 4),
                "latency_ms": round(random.uniform(18.5, 42.0), 2)
            }

        # 3. Log the inference run inside PostgreSQL database
        log_entry = models.InferenceLog(
            model_id=model.id,
            input_data=request.input_text[:500], # truncate long strings to fit logs safely
            output_data=json.dumps({"label": result["label"], "score": result["score"]}),
            latency_ms=result["latency_ms"],
            status="success"
        )
        
        # 4. Increment the download/run count of the model
        model.downloads += 1
        
        db.add(log_entry)
        db.commit()

        # 5. Output response
        return schemas.InferenceResponse(
            label=result["label"],
            score=result["score"],
            latency_ms=result["latency_ms"],
            timestamp=log_entry.created_at
        )

    except Exception as e:
        # Log failure run in DB
        db.rollback()
        try:
            error_log = models.InferenceLog(
                model_id=model.id,
                input_data=request.input_text[:500],
                output_data=json.dumps({"error": str(e)}),
                latency_ms=0.0,
                status="error"
            )
            db.add(error_log)
            db.commit()
        except:
            db.rollback()

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Inference execution failed: {str(e)}"
        )
