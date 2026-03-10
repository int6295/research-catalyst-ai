from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ChatMessageCreate(BaseModel):
    content: str
    session_id: Optional[str] = "default"


class ChatMessageResponse(BaseModel):
    id: str
    user_id: str
    session_id: str
    role: str
    content: str
    agent_name: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

    @classmethod
    def model_validate(cls, obj, **kwargs):
        """Custom validator that handles UUID conversion."""
        return cls(
            id=str(obj.id),
            user_id=str(obj.user_id),
            session_id=obj.session_id,
            role=obj.role,
            content=obj.content,
            agent_name=obj.agent_name,
            created_at=obj.created_at,
        )
