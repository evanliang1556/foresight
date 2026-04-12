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
TFIDF_PATH = os.path.join(PKL_DIR, "tfidf_vectorizer.pkl")
NN_PATH = os.path.join(PKL_DIR, "nn_similarity_model.pkl")
DB_PATH = os.path.join(PKL_DIR, "startup_database.pkl")

_funding_model = None
_risk_model = None
_tfidf = None
_nn = None
_db = None


def _load_models():
    global _funding_model, _risk_model, _tfidf, _nn, _db
    if _funding_model is None and os.path.exists(FUNDING_PATH):
        with open(FUNDING_PATH, "rb") as f:
            _funding_model = pickle.load(f)
    if _risk_model is None and os.path.exists(RISK_PATH):
        with open(RISK_PATH, "rb") as f:
            _risk_model = pickle.load(f)
    if _tfidf is None and os.path.exists(TFIDF_PATH):
        with open(TFIDF_PATH, "rb") as f:
            _tfidf = pickle.load(f)
    if _nn is None and os.path.exists(NN_PATH):
        with open(NN_PATH, "rb") as f:
            _nn = pickle.load(f)
    if _db is None and os.path.exists(DB_PATH):
        with open(DB_PATH, "rb") as f:
            _db = pickle.load(f)


def models_loaded() -> bool:
    return os.path.exists(FUNDING_PATH) and os.path.exists(RISK_PATH)


try:
    _load_models()
except Exception:
    pass

def find_similar_startups(query: str, n=3) -> list:
    _load_models()
    if not _tfidf or not _nn or not _db or not query.strip():
        return []
        
    vec = _tfidf.transform([query])
    distances, indices = _nn.kneighbors(vec, n_neighbors=n)
    
    results = []
    for idx in indices[0]:
        results.append(_db[idx])
        
    return results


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
