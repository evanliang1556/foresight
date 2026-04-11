import os
import json
from typing import List
from backend.models.schemas import QA, StartupScores
from backend.services.llm import call_llm, strip_markdown_fences

PROMPT_PATH = os.path.join(os.path.dirname(__file__), "..", "prompts", "startup_scorer.txt")
with open(PROMPT_PATH) as f:
    SYSTEM_PROMPT = f.read()

CATEGORIES = [
    "problem_clarity", "solution_uniqueness", "market_size", "business_model",
    "competitive_moat", "team_strength", "technical_feasibility", "traction",
    "scalability", "go_to_market", "financial_viability", "vision_ambition",
]

CATEGORY_LABELS = {
    "problem_clarity": "Problem Clarity", "solution_uniqueness": "Solution Uniqueness",
    "market_size": "Market Size", "business_model": "Business Model",
    "competitive_moat": "Competitive Moat", "team_strength": "Team Strength",
    "technical_feasibility": "Technical Feasibility", "traction": "Traction & Validation",
    "scalability": "Scalability", "go_to_market": "Go-to-Market",
    "financial_viability": "Financial Viability", "vision_ambition": "Vision & Ambition",
}

KEYWORD_MAP = {
    "problem_clarity": ["problem", "pain", "frustrat", "need", "struggle", "broken"],
    "solution_uniqueness": ["unique", "different", "novel", "first", "patent", "proprietary", "nobody"],
    "market_size": ["billion", "million", "tam", "sam", "market", "growing", "large", "huge"],
    "business_model": ["revenue", "price", "subscription", "saas", "freemium", "margin", "monetiz"],
    "competitive_moat": ["moat", "advantage", "barrier", "switch", "network effect", "ip", "patent"],
    "team_strength": ["experience", "built", "shipped", "years", "expert", "phd", "founded", "engineer"],
    "technical_feasibility": ["built", "prototype", "mvp", "stack", "api", "scale", "cloud", "deployed"],
    "traction": ["users", "customer", "revenue", "pilot", "beta", "growth", "retained", "paying"],
    "scalability": ["scale", "automat", "global", "expan", "replicate", "platform"],
    "go_to_market": ["marketing", "channel", "organic", "viral", "sales", "partner", "distribution"],
    "financial_viability": ["burn", "runway", "profit", "unit economics", "cac", "ltv", "margins"],
    "vision_ambition": ["vision", "future", "impact", "transform", "disrupt", "billion", "ipo"],
}


def _fallback_scores(history: List[QA]) -> StartupScores:
    all_text = " ".join(qa.answer.lower() for qa in history)
    scores = {}
    jitter = (sum(len(qa.answer) for qa in history) % 9) - 4
    for cat, keywords in KEYWORD_MAP.items():
        hits = sum(1 for kw in keywords if kw in all_text)
        scores[cat] = max(5, min(100, 40 + hits * 8 + jitter))
    return StartupScores(**scores)


def _parse_scores(raw: str) -> StartupScores:
    cleaned = strip_markdown_fences(raw)
    try:
        data = json.loads(cleaned)
        return StartupScores(**{
            k: max(0, min(100, int(data.get(k, 40)))) for k in CATEGORIES
        })
    except Exception:
        return StartupScores(**{k: 40 for k in CATEGORIES})


def _build_user_message(history: List[QA]) -> str:
    lines = [f"Full founder interview ({len(history)} questions):\n"]
    for i, qa in enumerate(history):
        lines.append(f"Q{i+1} [{qa.category}]: {qa.question}")
        lines.append(f"Founder: {qa.answer}\n")
    lines.append("Score this startup across all 12 categories (0-100). Be rigorous and honest.")
    return "\n".join(lines)


async def score_startup(history: List[QA]) -> tuple[StartupScores, bool]:
    """Returns (scores, gemini_powered)."""
    try:
        raw = await call_llm(SYSTEM_PROMPT, _build_user_message(history), json_mode=True)
        return _parse_scores(raw), True
    except Exception:
        return _fallback_scores(history), False
