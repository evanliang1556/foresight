import os
import json
import re
from typing import List
from backend.models.schemas import QuestionAnswer, TraitScores

REQUIRED_KEYS = {
    "risk_appetite",
    "ambition",
    "resilience",
    "cognitive_style",
    "social_engine",
    "moral_alignment",
}

SYSTEM_PROMPT_PATH = os.path.join(os.path.dirname(__file__), "..", "prompts", "context_extractor.txt")

with open(SYSTEM_PROMPT_PATH, "r") as f:
    SYSTEM_PROMPT = f.read()


def _build_user_message(answers: List[QuestionAnswer]) -> str:
    lines = ["Here are the user's answers:\n"]
    for qa in answers:
        lines.append(f"Q: {qa.question_text}")
        lines.append(f"A: {qa.answer}\n")
    lines.append("Analyze these answers and return the JSON.")
    return "\n".join(lines)


def _parse_traits(raw: str) -> TraitScores:
    cleaned = re.sub(r"```json?\s*|\s*```", "", raw.strip())
    try:
        data = json.loads(cleaned)
        assert REQUIRED_KEYS.issubset(data.keys()), "Missing required keys"
        clamped = {k: max(0.0, min(100.0, float(data[k]))) for k in REQUIRED_KEYS}
        return TraitScores(**clamped)
    except Exception:
        return TraitScores(
            risk_appetite=50.0,
            ambition=50.0,
            resilience=50.0,
            cognitive_style=50.0,
            social_engine=50.0,
            moral_alignment=50.0,
        )


async def _call_openai(system: str, user: str, json_mode: bool = False) -> str:
    from openai import AsyncOpenAI
    client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    kwargs = dict(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": system},
            {"role": "user", "content": user},
        ],
        temperature=0.3,
    )
    if json_mode:
        kwargs["response_format"] = {"type": "json_object"}
    response = await client.chat.completions.create(**kwargs)
    return response.choices[0].message.content


async def _call_gemini(system: str, user: str, json_mode: bool = False) -> str:
    import google.generativeai as genai
    genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
    model = genai.GenerativeModel(
        "gemini-1.5-flash",
        system_instruction=system,
    )
    response = await model.generate_content_async(user)
    return response.text


async def call_llm(system: str, user: str, json_mode: bool = False) -> str:
    provider = os.getenv("LLM_PROVIDER", "openai").lower()
    if provider == "gemini":
        return await _call_gemini(system, user, json_mode)
    return await _call_openai(system, user, json_mode)


async def extract_traits(answers: List[QuestionAnswer]) -> TraitScores:
    user_message = _build_user_message(answers)
    raw = await call_llm(SYSTEM_PROMPT, user_message, json_mode=True)
    return _parse_traits(raw)
