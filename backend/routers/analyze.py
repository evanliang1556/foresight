from fastapi import APIRouter, HTTPException
from backend.models.schemas import AnalyzeRequest, AnalyzeResponse
from backend.services.startup_scorer import score_startup
from backend.services.predictive_brain import predict, calculate_letter_grade
from backend.services.storyweaver import weave_story

router = APIRouter()


@router.post("/api/analyze", response_model=AnalyzeResponse)
async def analyze(req: AnalyzeRequest):
    if len(req.history) < 3:
        raise HTTPException(status_code=400, detail="At least 3 Q&A responses required.")

    scores, scorer_powered = await score_startup(req.history)
    predictions = predict(scores)
    narrative, story_powered = await weave_story(req.history, scores, predictions)
    letter_grade = calculate_letter_grade(scores)

    return AnalyzeResponse(
        scores=scores,
        predictions=predictions,
        narrative=narrative,
        letter_grade=letter_grade,
        gemini_powered=scorer_powered or story_powered,
    )
