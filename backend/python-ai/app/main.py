from fastapi import FastAPI
from app.schemas import NewsRequest, NewsResponse
from app.analyzer import analyze_news

app = FastAPI(title="AI News Analyzer")

@app.get("/")
def health():
    return {"status": "AI service running"}

@app.post("/analyze", response_model=NewsResponse)
def analyze(request: NewsRequest):
    return analyze_news(request.text)
