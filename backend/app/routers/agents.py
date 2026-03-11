from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.database import get_db
from app.models.user import User
from app.models.agent_log import AgentLog
from app.schemas import AgentLogResponse
from app.utils.dependencies import get_current_user
from app.services.agent_service import agent_service

router = APIRouter(prefix="/api/agents", tags=["Agents"])


@router.get("/status")
async def get_agent_status():
    """Get status of all AI agents."""
    agents_info = []
    for key, agent in agent_service.agents.items():
        agents_info.append({
            "key": key,
            "name": agent.name,
            "description": agent.description,
            "model": agent.model_name,
            "has_api_key": agent.client is not None,
            "status": "active" if agent.client else "mock",
        })
    return agents_info


@router.get("/logs", response_model=List[AgentLogResponse])
async def get_agent_logs(
    limit: int = 20,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(AgentLog)
        .where(AgentLog.user_id == current_user.id)
        .order_by(AgentLog.created_at.desc())
        .limit(limit)
    )
    logs = result.scalars().all()
    return [AgentLogResponse.model_validate(log) for log in logs]
