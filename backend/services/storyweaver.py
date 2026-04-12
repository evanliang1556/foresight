import os
from typing import List
from backend.models.schemas import QA, StartupScores, Predictions
from backend.services.llm import call_llm
from backend.services.startup_scorer import CATEGORIES, CATEGORY_LABELS

PROMPT_PATH = os.path.join(os.path.dirname(__file__), "..", "prompts", "storyweaver.txt")
with open(PROMPT_PATH) as f:
    SYSTEM_PROMPT = f.read()


def _fallback_narrative(scores: StartupScores, predictions: Predictions) -> str:
    score_dict = {col: getattr(scores, col) for col in CATEGORIES}
    avg = sum(score_dict.values()) / len(score_dict)
    top = sorted(score_dict.items(), key=lambda x: x[1], reverse=True)[:2]
    weak = sorted(score_dict.items(), key=lambda x: x[1])[:2]

    p1 = (
        f"This startup presents an overall profile scoring {avg:.0f}/100 across 12 VC evaluation dimensions. "
        f"The strongest signals are in {CATEGORY_LABELS[top[0][0]]} ({top[0][1]}) "
        f"and {CATEGORY_LABELS[top[1][0]]} ({top[1][1]}), "
        f"suggesting the founding team has clarity in these areas."
    )
    p2 = (
        f"The primary concerns center on {CATEGORY_LABELS[weak[0][0]]} ({weak[0][1]}) "
        f"and {CATEGORY_LABELS[weak[1][0]]} ({weak[1][1]}). "
        f"These gaps represent the clearest path to improving investor readiness. "
        f"A seed-stage investor would want to see meaningful progress here before committing capital."
    )
    fp = predictions.funding_probability
    fr = predictions.failure_risk
    p3 = (
        f"The ML model — trained on 5,000 real startup records — assigns a {fp}% funding probability "
        f"and predicts {fr} critical failure events over the next 5 years. "
        + (
            f"At {fp}%, this startup sits in a competitive but fundable position. "
            if fp >= 50
            else f"At {fp}%, substantial work is needed before this is investor-ready. "
        )
        + "Add an API key for a full AI-generated investment thesis."
    )
    
    pivots = [
        f"Focus entirely on optimizing {CATEGORY_LABELS[weak[0][0]]} by hiring a specialized advisor.",
        f"Re-evaluate {CATEGORY_LABELS[weak[1][0]]} to target a smaller, more accessible sub-market.",
        "Secure early LOIs (Letters of Intent) to artificially inflate early traction and override model deficiencies."
    ]
    
    return f"{p1}\n\n{p2}\n\n{p3}", pivots


def _build_user_message(history: List[QA], scores: StartupScores, predictions: Predictions) -> str:
    score_dict = {col: getattr(scores, col) for col in CATEGORIES}
    qa_context = "\n".join(
        f"  Q: {qa.question[:80]}\n  A: {qa.answer[:150]}"
        for qa in history[:10]
    )
    scores_text = "\n".join(
        f"  {CATEGORY_LABELS[k]}: {v}/100" for k, v in score_dict.items()
    )
    return (
        f"SCORES:\n{scores_text}\n\n"
        f"ML PREDICTIONS:\n"
        f"  Funding Probability: {predictions.funding_probability}%\n"
        f"  Failure Risk Events (5yr): {predictions.failure_risk}\n\n"
        f"KEY INTERVIEW EXCERPTS:\n{qa_context}\n\n"
        f"Write the 3-paragraph investment thesis now."
    )


async def weave_story(
    history: List[QA],
    scores: StartupScores,
    predictions: Predictions,
) -> tuple[str, list, bool]:
    """Returns (narrative, pivots, llm_powered)."""
    try:
        raw_output = await call_llm(SYSTEM_PROMPT, _build_user_message(history, scores, predictions))
        if len(raw_output) > 50:
            if "---PIVOTS---" in raw_output:
                parts = raw_output.split("---PIVOTS---")
                narrative = parts[0].strip()
                pivots_text = parts[1].strip().split('\n')
                pivots = [p.strip('- ').strip() for p in pivots_text if p.strip()]
                return narrative, pivots, True
            else:
                return raw_output.strip(), ["Expand user acquisition strategy.", "Reassess pricing model.", "Target enterprise buyers."], True
    except Exception:
        pass
    return *(_fallback_narrative(scores, predictions)), False
