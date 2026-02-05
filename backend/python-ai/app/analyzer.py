def analyze_news(text: str):
    score = 100
    reasons = []
    lower = text.lower()

    sensational = [
        "breaking",
        "shocking",
        "you won't believe",
        "exposed",
        "viral"
    ]

    for word in sensational:
        if word in lower:
            score -= 10
            reasons.append(f"Sensational phrase detected: {word}")

    if sum(c.isupper() for c in text) / len(text) > 0.3:
        score -= 15
        reasons.append("Too many capital letters")

    if "http" not in lower and "source" not in lower:
        score -= 15
        reasons.append("No sources mentioned")

    verdict = (
        "Likely credible" if score >= 70
        else "Suspicious" if score >= 40
        else "Likely fake or misleading"
    )

    return {
        "credibility_score": max(score, 0),
        "verdict": verdict,
        "reasons": reasons
    }
