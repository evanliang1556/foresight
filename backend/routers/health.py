from fastapi import APIRouter
from backend.services.predictive_brain import models_loaded

router = APIRouter()


@router.get("/api/health")
def health_check():
    return {"status": "ok", "models_loaded": models_loaded()}
