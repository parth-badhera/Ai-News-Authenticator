from pydantic import BaseModel
from typing import List

class NewsRequest(BaseModel):
    text: str

class NewsResponse(BaseModel):
    credibility_score: int
    verdict: str
    reasons: List[str]
