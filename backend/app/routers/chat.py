from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.database import get_db
from app.models.user import User
from app.models.chat_message import ChatMessage
from app.models.agent_log import AgentLog
from app.schemas.chat import ChatMessageCreate, ChatMessageResponse
from app.utils.dependencies import get_current_user
from app.services.agent_service import agent_service

router = APIRouter(prefix="/api/chat", tags=["Chat"])


@router.get("/history", response_model=List[ChatMessageResponse])
async def get_chat_history(
    session_id: str = "default",
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(ChatMessage)
        .where(ChatMessage.user_id == current_user.id, ChatMessage.session_id == session_id)
        .order_by(ChatMessage.created_at.asc())
    )
    messages = result.scalars().all()
    return [ChatMessageResponse.model_validate(m) for m in messages]


@router.post("/message", response_model=ChatMessageResponse)
async def send_message(
    data: ChatMessageCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    # Save user message
    user_msg = ChatMessage(
        user_id=current_user.id,
        session_id=data.session_id or "default",
        role="user",
        content=data.content,
    )
    db.add(user_msg)
    await db.commit()

    # Get AI response from Research Director
    result = await agent_service.chat(data.content)

    # Save AI response
    ai_msg = ChatMessage(
        user_id=current_user.id,
        session_id=data.session_id or "default",
        role="assistant",
        content=result["response"],
        agent_name=result["agent_name"],
    )
    db.add(ai_msg)

    # Log agent activity
    agent_log = AgentLog(
        user_id=current_user.id,
        agent_name=result["agent_name"],
        action=f"Responded to: {data.content[:100]}",
        status="completed",
        duration_ms=result["duration_ms"],
    )
    db.add(agent_log)

    await db.commit()
    await db.refresh(ai_msg)

    return ChatMessageResponse.model_validate(ai_msg)
