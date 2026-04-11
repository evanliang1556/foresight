from fastapi import APIRouter
from backend.models.schemas import NextQuestionRequest, NextQuestionResponse
from backend.services.question_generator import get_next_question

router = APIRouter()


@router.post("/api/next-question", response_model=NextQuestionResponse)
async def next_question(req: NextQuestionRequest):
    result = await get_next_question(req.history)
    return NextQuestionResponse(**result)
