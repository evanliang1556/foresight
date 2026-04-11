import os
import pickle
import numpy as np
from backend.models.schemas import StartupScores, Predictions

FEATURE_COLS = [
    "problem_clarity", "solution_uniqueness", "market_size", "business_model",
    "competitive_moat", "team_strength", "technical_feasibility", "traction",
    "scalability", "go_to_market", "financial_viability", "vision_ambition",
]

PKL_DIR = os.path.join(os.path.dirname(__file__), "..", "models", "pkl")
FUNDING_PATH = os.path.join(PKL_DIR, "funding_probability_model.pkl")
RISK_PATH = os.path.join(PKL_DIR, "failure_risk_model.pkl")

_funding_model = None
_risk_model = None


def _load_models():
    global _funding_model, _risk_model
    if _funding_model is None:
        with open(FUNDING_PATH, "rb") as f:
            _funding_model = pickle.load(f)
    if _risk_model is None:
        with open(RISK_PATH, "rb") as f:
            _risk_model = pickle.load(f)


def models_loaded() -> bool:
    return os.path.exists(FUNDING_PATH) and os.path.exists(RISK_PATH)


try:
    _load_models()
except Exception:
    pass


def predict(scores: StartupScores) -> Predictions:
    _load_models()
    X = np.array([[getattr(scores, col) for col in FEATURE_COLS]])
    funding = int(np.clip(round(_funding_model.predict(X)[0]), 0, 100))
    risk = int(np.clip(round(_risk_model.predict(X)[0]), 0, 10))
    return Predictions(funding_probability=funding, failure_risk=risk)


def calculate_letter_grade(scores: StartupScores) -> str:
    values = [getattr(scores, col) for col in FEATURE_COLS]
    avg = sum(values) / len(values)
    if avg >= 90: return "A+"
    if avg >= 85: return "A"
    if avg >= 80: return "A-"
    if avg >= 75: return "B+"
    if avg >= 70: return "B"
    if avg >= 65: return "B-"
    if avg >= 60: return "C+"
    if avg >= 55: return "C"
    if avg >= 50: return "C-"
    if avg >= 45: return "D+"
    if avg >= 40: return "D"
    if avg >= 35: return "D-"
    return "F"
