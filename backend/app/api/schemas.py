from pydantic import BaseModel


class ResearchRequest(BaseModel):
    topic: str


class CritiqueRequest(BaseModel):
    report: str
