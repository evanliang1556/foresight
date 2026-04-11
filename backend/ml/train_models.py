"""
train_models.py — Train Random Forest regressors on real-derived startup data:
  - funding_probability_model.pkl
  - failure_risk_model.pkl
"""

import os
import pickle
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score

FEATURE_COLS = [
    "problem_clarity", "solution_uniqueness", "market_size", "business_model",
    "competitive_moat", "team_strength", "technical_feasibility", "traction",
    "scalability", "go_to_market", "financial_viability", "vision_ambition",
]

RANDOM_SEED = 42


def main():
    data_path = os.path.join(os.path.dirname(__file__), "training_data.csv")
    if not os.path.exists(data_path):
        raise FileNotFoundError(
            f"Training data not found at {data_path}. "
            "Run generate_training_data.py first."
        )

    df = pd.read_csv(data_path)
    X = df[FEATURE_COLS].values

    pkl_dir = os.path.join(os.path.dirname(__file__), "..", "models", "pkl")
    os.makedirs(pkl_dir, exist_ok=True)

    # --- Model 1: funding_probability ---
    y_funding = df["funding_probability"].values
    X_tr, X_te, y_tr, y_te = train_test_split(X, y_funding, test_size=0.2, random_state=RANDOM_SEED)
    clf_funding = RandomForestRegressor(n_estimators=200, max_depth=14, random_state=RANDOM_SEED, n_jobs=-1)
    clf_funding.fit(X_tr, y_tr)
    preds = clf_funding.predict(X_te)
    print("=== Funding Probability Model ===")
    print(f"  MAE : {mean_absolute_error(y_te, preds):.2f}")
    print(f"  R²  : {r2_score(y_te, preds):.4f}")

    path = os.path.join(pkl_dir, "funding_probability_model.pkl")
    with open(path, "wb") as f:
        pickle.dump(clf_funding, f)
    print(f"  Saved → {path}\n")

    # --- Model 2: failure_risk ---
    y_risk = df["failure_risk"].values
    X_tr, X_te, y_tr, y_te = train_test_split(X, y_risk, test_size=0.2, random_state=RANDOM_SEED)
    clf_risk = RandomForestRegressor(n_estimators=200, max_depth=14, random_state=RANDOM_SEED, n_jobs=-1)
    clf_risk.fit(X_tr, y_tr)
    preds = clf_risk.predict(X_te)
    print("=== Failure Risk Model (real data) ===")
    print(f"  MAE : {mean_absolute_error(y_te, preds):.2f}")
    print(f"  R²  : {r2_score(y_te, preds):.4f}")

    path = os.path.join(pkl_dir, "failure_risk_model.pkl")
    with open(path, "wb") as f:
        pickle.dump(clf_risk, f)
    print(f"  Saved → {path}\n")

    print("Both models trained and saved.")


if __name__ == "__main__":
    main()
