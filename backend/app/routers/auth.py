from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.models.user import User
from app.schemas import UserResponse
from app.utils.dependencies import get_current_user
from pydantic import BaseModel
from app.config import settings
import urllib.request
import json

router = APIRouter(prefix="/api/auth", tags=["Auth"])

class SignupRequest(BaseModel):
    email: str
    password: str
    full_name: str
    institution: str = ""
    department: str = ""


@router.post("/signup")
def signup(data: SignupRequest):
    """Bypasses Supabase rate limit by using Admin API to create user & auto-confirm email."""
    url = f"{settings.SUPABASE_URL}/auth/v1/admin/users"
    headers = {
        "apikey": settings.SUPABASE_SERVICE_ROLE_KEY,
        "Authorization": f"Bearer {settings.SUPABASE_SERVICE_ROLE_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "email": data.email,
        "password": data.password,
        "email_confirm": True,
        "user_metadata": {
            "full_name": data.full_name,
            "institution": data.institution,
            "department": data.department
        }
    }
    req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers=headers)
    try:
        response = urllib.request.urlopen(req)
        return {"status": "success", "user": json.loads(response.read().decode())}
    except urllib.error.HTTPError as e:
        error_body = e.read().decode()
        try:
            msg = json.loads(error_body).get("msg", "Signup failed")
        except:
            msg = "Signup failed"
        raise HTTPException(status_code=400, detail=msg)


@router.get("/me", response_model=UserResponse)
async def get_me(current_user: User = Depends(get_current_user)):
    """Get the current user profile.

    Supabase handles signup/login on the frontend.
    This endpoint validates the Supabase JWT and returns/creates the user profile.
    First-time users are auto-created via get_current_user dependency.
    """
    return UserResponse.model_validate(current_user)
