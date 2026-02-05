from pydantic import BaseModel

class NewsRequest(BaseModel):
    text: str

class NewsResponse(BaseModel):
    credibility_score: int
    verdict: str
    confidence: float
    model: str
