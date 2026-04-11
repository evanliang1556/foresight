import os
import json
from typing import List, Optional
from backend.models.schemas import QA
from backend.services.llm import call_llm, strip_markdown_fences

PROMPT_PATH = os.path.join(os.path.dirname(__file__), "..", "prompts", "question_generator.txt")
with open(PROMPT_PATH) as f:
    SYSTEM_PROMPT = f.read()

CATEGORIES = [
    "problem_clarity", "solution_uniqueness", "market_size", "business_model",
    "competitive_moat", "team_strength", "technical_feasibility", "traction",
    "scalability", "go_to_market", "financial_viability", "vision_ambition",
]

TOTAL_QUESTIONS = 20

SEED_QUESTIONS = [
    {"question": "Describe your startup in one sentence — what does it do and for whom?", "category": "problem_clarity"},
    {"question": "What specific problem are you solving, and how do people currently deal with it?", "category": "solution_uniqueness"},
    {"question": "How does your solution work? Walk me through the core product or service.", "category": "technical_feasibility"},
    {"question": "Who is on your team, and what makes you the right people to build this?", "category": "team_strength"},
    {"question": "Have you launched anything yet? Tell me about any users, revenue, or pilots.", "category": "traction"},
]

FALLBACK_QUESTIONS = [
    {"question": "How big is the market you're targeting? Can you estimate the total addressable market?", "category": "market_size"},
    {"question": "What's your revenue model? How will you make money?", "category": "business_model"},
    {"question": "Who are your main competitors, and what makes you different from them?", "category": "competitive_moat"},
    {"question": "What's your go-to-market strategy? How will you acquire your first 1,000 customers?", "category": "go_to_market"},
    {"question": "What's your current burn rate, and how long is your runway?", "category": "financial_viability"},
    {"question": "Can you walk me through your tech stack and architecture?", "category": "technical_feasibility"},
    {"question": "What does your product roadmap look like for the next 12 months?", "category": "scalability"},
    {"question": "Have you talked to potential customers? What feedback have you gotten?", "category": "traction"},
    {"question": "What's the biggest risk to your startup right now?", "category": "problem_clarity"},
    {"question": "Where do you see this company in 5 years?", "category": "vision_ambition"},
    {"question": "How does your pricing compare to alternatives in the market?", "category": "business_model"},
    {"question": "What unique expertise does your team bring that competitors can't easily replicate?", "category": "team_strength"},
    {"question": "What's your customer retention strategy?", "category": "scalability"},
    {"question": "Have you filed any patents or do you have other IP protections?", "category": "competitive_moat"},
    {"question": "What metrics are you tracking to measure product-market fit?", "category": "traction"},
]


async def _llm_next_question(history: List[QA]) -> Optional[dict]:
    covered_counts: dict[str, int] = {}
    for qa in history:
        covered_counts[qa.category] = covered_counts.get(qa.category, 0) + 1

    uncovered = [c for c in CATEGORIES if c not in covered_counts]
    least_covered = sorted(covered_counts.keys(), key=lambda x: covered_counts[x])

    coverage_note = ""
    if uncovered:
        coverage_note += f"\nCategories NOT yet covered: {uncovered}"
    if least_covered:
        coverage_note += f"\nLeast covered: {least_covered[:3]}"

    convo = "\n\n".join(
        f"Q{i+1} [{qa.category}]: {qa.question}\nFounder: {qa.answer}"
        for i, qa in enumerate(history)
    )
    user_msg = (
        f"Interview so far (Question {len(history)} of {TOTAL_QUESTIONS}):\n\n"
        f"{convo}\n{coverage_note}\n\n"
        f"Generate the next question (Question {len(history)+1}). "
        "Target uncovered or weakly covered categories."
    )

    raw = await call_llm(SYSTEM_PROMPT, user_msg, json_mode=True)
    data = json.loads(strip_markdown_fences(raw))
    category = data.get("category", "problem_clarity")
    if category not in CATEGORIES:
        category = uncovered[0] if uncovered else "market_size"
    return {"question": data["question"], "category": category}


async def get_next_question(history: List[QA]) -> dict:
    """Returns {question, category, question_number, total_questions, done}."""
    n = len(history)

    if n >= TOTAL_QUESTIONS:
        return {"question": "", "category": "", "question_number": TOTAL_QUESTIONS,
                "total_questions": TOTAL_QUESTIONS, "done": True}

    if n < len(SEED_QUESTIONS):
        q = SEED_QUESTIONS[n]
        return {**q, "question_number": n + 1, "total_questions": TOTAL_QUESTIONS, "done": False}

    try:
        result = await _llm_next_question(history)
    except Exception:
        result = None

    if not result:
        idx = (n - len(SEED_QUESTIONS)) % len(FALLBACK_QUESTIONS)
        result = FALLBACK_QUESTIONS[idx]

    return {**result, "question_number": n + 1, "total_questions": TOTAL_QUESTIONS, "done": False}


def get_first_question() -> dict:
    q = SEED_QUESTIONS[0]
    return {**q, "question_number": 1, "total_questions": TOTAL_QUESTIONS}
