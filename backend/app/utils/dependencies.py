from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import Optional
import uuid

from app.database import get_db
from app.config import settings
from app.models.user import User

security = HTTPBearer(auto_error=False)

# Default dev user ID
DEV_USER_ID = "00000000-0000-0000-0000-000000000001"


async def get_or_create_dev_user(db: AsyncSession) -> User:
    """Get or create a default dev user for when auth is disabled."""
    result = await db.execute(select(User).where(User.id == DEV_USER_ID))
    user = result.scalar_one_or_none()

    if user is None:
        user = User(
            id=DEV_USER_ID,
            auth_id="dev-user",
            email="dev@researchcatalyst.ai",
            full_name="Dev Researcher",
            institution="Development",
            department="AI Research",
            role="Researcher",
            bio="Default development user",
        )
        db.add(user)
        await db.commit()
        await db.refresh(user)

    return user


async def get_current_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(security),
    db: AsyncSession = Depends(get_db),
) -> User:
    """Extract the current user.
    
    Auth is completely bypassed for now. Always returns a dev user.
    """
    return await get_or_create_dev_user(db)

