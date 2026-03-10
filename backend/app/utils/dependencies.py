from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import jwt

from app.database import get_db
from app.config import settings
from app.models.user import User

security = HTTPBearer()


def verify_supabase_token(token: str) -> dict | None:
    """Verify a Supabase JWT and return the payload."""
    try:
        payload = jwt.decode(
            token,
            settings.SUPABASE_JWT_SECRET,
            algorithms=["HS256"],
            audience="authenticated",
        )
        return payload
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncSession = Depends(get_db),
) -> User:
    """Extract the current user from a Supabase JWT token.

    If the user exists in our DB, return them.
    If not (first login), auto-create a profile row.
    """
    token = credentials.credentials
    payload = verify_supabase_token(token)

    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired Supabase token",
        )

    # Supabase puts the user UUID in the "sub" claim
    auth_id = payload.get("sub")
    if auth_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token payload — missing sub claim",
        )

    # Look up user by their Supabase auth ID
    result = await db.execute(select(User).where(User.auth_id == auth_id))
    user = result.scalar_one_or_none()

    if user is None:
        # Auto-create profile on first authenticated request
        email = payload.get("email", "")
        user_metadata = payload.get("user_metadata", {})
        user = User(
            auth_id=auth_id,
            email=email,
            full_name=user_metadata.get("full_name", email.split("@")[0]),
            institution=user_metadata.get("institution", ""),
            department=user_metadata.get("department", ""),
        )
        db.add(user)
        await db.commit()
        await db.refresh(user)

    return user
