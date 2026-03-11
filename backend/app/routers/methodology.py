from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.models.user import User
from app.models.agent_log import AgentLog
from app.utils.dependencies import get_current_user
from app.services.agent_service import agent_service
from pydantic import BaseModel
from typing import List

router = APIRouter(prefix="/api/methodology", tags=["Methodology"])


class MethodologyDesignRequest(BaseModel):
    research_question: str
    methodology_types: List[str] = []
    context: str = ""


@router.post("/design")
async def design_methodology(
    data: MethodologyDesignRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """AI-powered methodology design using Methodology Design Agent."""
    context = ""
    if data.methodology_types:
        context += f"Preferred methodology types: {', '.join(data.methodology_types)}"
    if data.context:
        context += f"\n{data.context}"

    result = await agent_service.design_methodology(data.research_question, context=context)

    agent_log = AgentLog(
        user_id=current_user.id,
        agent_name="Methodology Design Agent",
        action=f"Designed methodology for: {data.research_question[:80]}",
        status="completed",
        duration_ms=result["duration_ms"],
    )
    db.add(agent_log)
    await db.commit()

    return {"ai_response": result["response"], "agent_name": result["agent_name"]}
