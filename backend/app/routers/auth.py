from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.models.user import User
from app.schemas import UserResponse
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/api/auth", tags=["Auth"])


@router.get("/me", response_model=UserResponse)
async def get_me(current_user: User = Depends(get_current_user)):
    """Get the current user profile.

    Supabase handles signup/login on the frontend.
    This endpoint validates the Supabase JWT and returns/creates the user profile.
    First-time users are auto-created via get_current_user dependency.
    """
    return UserResponse.model_validate(current_user)
