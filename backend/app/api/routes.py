from fastapi import APIRouter, HTTPException

from app.api.schemas import CritiqueRequest, ResearchRequest
from app.services.pipeline import generate_critique, generate_draft

router = APIRouter(prefix="/api", tags=["research"])


@router.post("/draft")
async def handle_draft(payload: ResearchRequest):
    if not payload.topic.strip():
        raise HTTPException(status_code=400, detail="Topic cannot be empty")
    try:
        return generate_draft(payload.topic)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/critique")
async def handle_critique(payload: CritiqueRequest):
    try:
        critique = generate_critique(payload.report)
        return {"critique": critique}
    except Exception as e:
        print(f"CRASH REPORT: {repr(e)}")
        raise HTTPException(status_code=500, detail=str(e))
