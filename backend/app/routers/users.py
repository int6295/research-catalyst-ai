from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.models.user import User
from app.schemas import UserUpdate, UserResponse
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/api/users", tags=["Users"])


@router.get("/me", response_model=UserResponse)
async def get_profile(current_user: User = Depends(get_current_user)):
    return UserResponse.model_validate(current_user)


@router.put("/me", response_model=UserResponse)
async def update_profile(
    data: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if data.full_name is not None:
        current_user.full_name = data.full_name
    if data.institution is not None:
        current_user.institution = data.institution
    if data.department is not None:
        current_user.department = data.department
    if data.role is not None:
        current_user.role = data.role
    if data.bio is not None:
        current_user.bio = data.bio

    await db.commit()
    await db.refresh(current_user)
    return UserResponse.model_validate(current_user)
