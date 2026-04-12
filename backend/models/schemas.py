from pydantic import BaseModel, Field
from typing import List


class QA(BaseModel):
    question: str
    answer: str
    category: str = ""


class StartupScores(BaseModel):
    problem_clarity: int = Field(ge=0, le=100)
    solution_uniqueness: int = Field(ge=0, le=100)
    market_size: int = Field(ge=0, le=100)
    business_model: int = Field(ge=0, le=100)
    competitive_moat: int = Field(ge=0, le=100)
    team_strength: int = Field(ge=0, le=100)
    technical_feasibility: int = Field(ge=0, le=100)
    traction: int = Field(ge=0, le=100)
    scalability: int = Field(ge=0, le=100)
    go_to_market: int = Field(ge=0, le=100)
    financial_viability: int = Field(ge=0, le=100)
    vision_ambition: int = Field(ge=0, le=100)


class Predictions(BaseModel):
    funding_probability: int
    failure_risk: int


class SimilarCompany(BaseModel):
    name: str
    one_liner: str
    status: str


class AnalyzeResponse(BaseModel):
    scores: StartupScores
    predictions: Predictions
    narrative: str
    letter_grade: str
    gemini_powered: bool = False
    similar_companies: List[SimilarCompany] = []
    pivots: List[str] = []


class NextQuestionRequest(BaseModel):
    history: List[QA]


class NextQuestionResponse(BaseModel):
    question: str
    category: str
    question_number: int
    total_questions: int
    done: bool = False


class StartResponse(BaseModel):
    question: str
    category: str
    question_number: int
    total_questions: int


class AnalyzeRequest(BaseModel):
    history: List[QA]
