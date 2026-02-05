import joblib
import os

# Load ML artifacts only once (important for performance)
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

MODEL_PATH = os.path.join(BASE_DIR, "ml", "model.pkl")
VECTORIZER_PATH = os.path.join(BASE_DIR, "ml", "vectorizer.pkl")

model = joblib.load(MODEL_PATH)
vectorizer = joblib.load(VECTORIZER_PATH)


def analyze_news(text: str):
    """
    Analyze news credibility using a trained ML model.
    Returns probabilistic credibility score.
    """

    # Transform text into vector
    X = vectorizer.transform([text])

    # Probability that news is REAL
    prob_real = model.predict_proba(X)[0][1]

    # Convert probability to score (0–100)
    credibility_score = int(prob_real * 100)

    # Verdict mapping
    if credibility_score >= 70:
        verdict = "Likely credible"
    elif credibility_score >= 40:
        verdict = "Suspicious"
    else:
        verdict = "Likely fake or misleading"

    return {
        "credibility_score": credibility_score,
        "verdict": verdict,
        "confidence": round(prob_real, 3),
        "model": "logistic_regression_v1"
    }
