import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, Text, JSON
from app.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    auth_id = Column(String(255), unique=True, nullable=False, index=True)  # Supabase Auth ID
    email = Column(String(255), unique=True, nullable=False, index=True)
    full_name = Column(String(255), default="")
    institution = Column(String(255), default="")
    department = Column(String(255), default="")
    role = Column(String(100), default="")
    bio = Column(Text, default="")
    avatar_url = Column(String(500), default="")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
