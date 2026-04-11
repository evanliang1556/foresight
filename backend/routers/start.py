from fastapi import APIRouter
from backend.models.schemas import StartResponse
from backend.services.question_generator import get_first_question

router = APIRouter()


@router.get("/api/start", response_model=StartResponse)
async def start():
    return StartResponse(**get_first_question())
