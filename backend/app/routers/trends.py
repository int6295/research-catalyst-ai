from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.models.user import User
from app.models.agent_log import AgentLog
from app.utils.dependencies import get_current_user
from app.services.agent_service import agent_service
from pydantic import BaseModel

router = APIRouter(prefix="/api/trends", tags=["Trends"])


class TrendAnalyzeRequest(BaseModel):
    topic: str
    time_range: str = "1Y"
    context: str = ""


@router.post("/analyze")
async def analyze_trends(
    data: TrendAnalyzeRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """AI-powered trend analysis using Trend Analysis Agent."""
    context = f"Time range: {data.time_range}"
    if data.context:
        context += f"\n{data.context}"

    result = await agent_service.analyze_trends(data.topic, context=context)

    agent_log = AgentLog(
        user_id=current_user.id,
        agent_name="Trend Analysis Agent",
        action=f"Analyzed trends for: {data.topic}",
        status="completed",
        duration_ms=result["duration_ms"],
    )
    db.add(agent_log)
    await db.commit()

    return {"ai_response": result["response"], "agent_name": result["agent_name"]}
