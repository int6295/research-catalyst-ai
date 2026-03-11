from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.models.user import User
from app.models.agent_log import AgentLog
from app.utils.dependencies import get_current_user
from app.services.agent_service import agent_service
from pydantic import BaseModel

router = APIRouter(prefix="/api/novelty", tags=["Novelty"])


class NoveltyScoreRequest(BaseModel):
    research_description: str
    context: str = ""


@router.post("/score")
async def score_novelty(
    data: NoveltyScoreRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """AI-powered novelty scoring using Novelty Scoring Agent."""
    result = await agent_service.score_novelty(data.research_description, context=data.context)

    agent_log = AgentLog(
        user_id=current_user.id,
        agent_name="Novelty Scoring Agent",
        action=f"Scored novelty for: {data.research_description[:80]}",
        status="completed",
        duration_ms=result["duration_ms"],
    )
    db.add(agent_log)
    await db.commit()

    return {"ai_response": result["response"], "agent_name": result["agent_name"]}
