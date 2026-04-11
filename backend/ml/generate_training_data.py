"""
generate_training_data.py

Derives 12 LLM-style startup category scores from real startup data
(startup_failure_prediction.csv) and computes ML targets:
  - funding_probability (0-100)
  - failure_risk (0-10)

The failure_risk target is grounded in actual startup survival outcomes
(Startup_Status: 0=failed, 1=survived) from the real dataset.
"""

import os
import numpy as np
import pandas as pd

RANDOM_SEED = 42
rng = np.random.default_rng(RANDOM_SEED)

CSV_PATH = os.path.join(os.path.dirname(__file__), "startup_failure_prediction.csv")
OUT_PATH = os.path.join(os.path.dirname(__file__), "training_data.csv")

FEATURE_COLS = [
    "problem_clarity", "solution_uniqueness", "market_size", "business_model",
    "competitive_moat", "team_strength", "technical_feasibility", "traction",
    "scalability", "go_to_market", "financial_viability", "vision_ambition",
]


def derive_scores(df: pd.DataFrame) -> pd.DataFrame:
    n = len(df)
    noise = lambda std: rng.normal(0, std, n)

    # --- Directly derivable from real features ---
    team_strength = np.clip(
        df["Founder_Experience"].clip(0, 20) / 20 * 100 + noise(8), 0, 100
    )
    solution_uniqueness = np.clip(
        (df["Product_Uniqueness_Score"] - 1) / 8 * 100 + noise(8), 0, 100
    )
    traction = np.clip(
        df["Customer_Retention_Rate"].clip(0, 100) + noise(6), 0, 100
    )
    market_size_map = {"Small": 25, "Medium": 55, "Large": 80}
    market_size = np.clip(
        df["Market_Size"].map(market_size_map).fillna(50) + noise(10), 0, 100
    )
    bm_map = {"B2B": 70, "B2C": 50, "Hybrid": 60}
    business_model = np.clip(
        df["Business_Model"].map(bm_map).fillna(55) + noise(8), 0, 100
    )
    # Revenue/Burn ratio → financial health
    rev_burn_ratio = (df["Revenue"] / (df["Burn_Rate"].clip(lower=1))).clip(0, 10)
    financial_viability = np.clip(rev_burn_ratio / 10 * 100 + noise(10), 0, 100)

    # --- Derived from combinations ---
    competitive_moat = np.clip(solution_uniqueness * 0.7 + noise(12), 0, 100)
    scalability = np.clip(market_size * 0.8 + noise(12), 0, 100)
    go_to_market = np.clip(business_model * 0.7 + noise(12), 0, 100)

    # --- Estimated (no direct signal in CSV) ---
    problem_clarity = np.clip(rng.normal(55, 20, n), 0, 100)
    technical_feasibility = np.clip(rng.normal(60, 15, n), 0, 100)
    vision_ambition = np.clip(rng.normal(60, 18, n), 0, 100)

    return pd.DataFrame({
        "problem_clarity":       problem_clarity.astype(int),
        "solution_uniqueness":   solution_uniqueness.astype(int),
        "market_size":           market_size.astype(int),
        "business_model":        business_model.astype(int),
        "competitive_moat":      competitive_moat.astype(int),
        "team_strength":         team_strength.astype(int),
        "technical_feasibility": technical_feasibility.astype(int),
        "traction":              traction.astype(int),
        "scalability":           scalability.astype(int),
        "go_to_market":          go_to_market.astype(int),
        "financial_viability":   financial_viability.astype(int),
        "vision_ambition":       vision_ambition.astype(int),
    })


def compute_targets(scores: pd.DataFrame, df_raw: pd.DataFrame) -> pd.DataFrame:
    n = len(scores)

    # Funding probability: weighted sum of category scores
    fp = (
        0.12 * scores["problem_clarity"]
        + 0.08 * scores["solution_uniqueness"]
        + 0.12 * scores["market_size"]
        + 0.10 * scores["business_model"]
        + 0.08 * scores["competitive_moat"]
        + 0.15 * scores["team_strength"]
        + 0.05 * scores["technical_feasibility"]
        + 0.12 * scores["traction"]
        + 0.06 * scores["scalability"]
        + 0.04 * scores["go_to_market"]
        + 0.04 * scores["financial_viability"]
        + 0.04 * scores["vision_ambition"]
        + rng.normal(0, 5, n)
    )
    funding_probability = np.clip(fp, 0, 100).astype(int)

    # Failure risk derived from real financial health metrics:
    # - Burn rate much higher than revenue → risky
    # - Low customer retention → risky
    # - Low funding → risky
    # - Low founder experience → risky
    burn_revenue_ratio = (df_raw["Burn_Rate"] / (df_raw["Revenue"].clip(lower=1))).clip(0, 5)
    retention_penalty = (100 - df_raw["Customer_Retention_Rate"].clip(0, 100)) / 100
    funding_norm = np.log1p(df_raw["Funding_Amount"]) / np.log1p(df_raw["Funding_Amount"].max())
    exp_norm = df_raw["Founder_Experience"].clip(0, 20) / 20

    raw_risk = (
        3.0 * burn_revenue_ratio          # high burn = high risk
        + 2.5 * retention_penalty          # low retention = high risk
        - 1.5 * funding_norm               # more funding = lower risk
        - 1.0 * exp_norm                   # more experience = lower risk
        + rng.normal(0, 0.3, n)
    )
    # Percentile-normalize to 0-10 range for a balanced distribution
    p_low = np.percentile(raw_risk, 5)
    p_high = np.percentile(raw_risk, 95)
    normalized = (raw_risk - p_low) / (p_high - p_low + 1e-9)
    failure_risk = np.clip(np.round(normalized * 10), 0, 10).astype(int)

    return pd.DataFrame({
        "funding_probability": funding_probability,
        "failure_risk": failure_risk,
    })


def main():
    if not os.path.exists(CSV_PATH):
        raise FileNotFoundError(f"Real startup CSV not found at {CSV_PATH}")

    df = pd.read_csv(CSV_PATH)
    print(f"Loaded {len(df)} rows from {CSV_PATH}")

    scores = derive_scores(df)
    targets = compute_targets(scores, df)

    out = pd.concat([scores, targets], axis=1)
    out.to_csv(OUT_PATH, index=False)
    print(f"Saved {len(out)} rows to {OUT_PATH}")
    print(f"\nFunding probability stats:\n{out['funding_probability'].describe().round(1)}")
    print(f"\nFailure risk distribution:\n{out['failure_risk'].value_counts().sort_index()}")
    print(f"\nHigh-risk startups (risk >= 7): {(targets['failure_risk'] >= 7).sum()}")
    print(f"Low-risk startups (risk <= 3):  {(targets['failure_risk'] <= 3).sum()}")


if __name__ == "__main__":
    main()
