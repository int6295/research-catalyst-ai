from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.database import get_db
from app.models.user import User
from app.models.research import ResearchGap
from app.models.agent_log import AgentLog
from app.schemas import GapIdentifyRequest, GapResponse
from app.utils.dependencies import get_current_user
from app.services.agent_service import agent_service

router = APIRouter(prefix="/api/gaps", tags=["Gaps"])


@router.get("", response_model=List[GapResponse])
async def list_gaps(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(ResearchGap)
        .where(ResearchGap.user_id == current_user.id)
        .order_by(ResearchGap.created_at.desc())
    )
    gaps = result.scalars().all()
    return [GapResponse.model_validate(g) for g in gaps]


@router.post("/identify")
async def identify_gaps(
    data: GapIdentifyRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """AI-powered gap identification."""
    result = await agent_service.identify_gaps(data.topic, context=data.context or "")

    agent_log = AgentLog(
        user_id=current_user.id,
        agent_name="Gap Identification Agent",
        action=f"Identified gaps for: {data.topic}",
        status="completed",
        duration_ms=result["duration_ms"],
    )
    db.add(agent_log)
    await db.commit()

    return {"ai_response": result["response"], "agent_name": result["agent_name"]}
