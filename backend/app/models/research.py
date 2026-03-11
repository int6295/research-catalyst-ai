import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, Text, Integer, Float, ForeignKey, JSON
from app.database import Base


class Paper(Base):
    __tablename__ = "papers"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    title = Column(String(500), nullable=False)
    authors = Column(JSON, default=list)  # stored as JSON array
    abstract = Column(Text, default="")
    source = Column(String(100), default="")
    venue = Column(String(255), default="")
    year = Column(Integer, default=2024)
    citations = Column(Integer, default=0)
    doi = Column(String(255), default="")
    tags = Column(JSON, default=list)  # stored as JSON array
    relevance_score = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)


class ResearchGap(Base):
    __tablename__ = "research_gaps"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    title = Column(String(500), nullable=False)
    description = Column(Text, default="")
    opportunity_score = Column(Float, default=0.0)
    related_papers = Column(JSON, default=list)  # stored as JSON array
    research_questions = Column(JSON, default=list)  # stored as JSON array
    domain = Column(String(255), default="")
    created_at = Column(DateTime, default=datetime.utcnow)


class Proposal(Base):
    __tablename__ = "proposals"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    title = Column(String(500), nullable=False)
    funding_agency = Column(String(255), default="")
    status = Column(String(50), default="draft")
    content = Column(JSON, default=dict)  # stored as JSON object
    novelty_score = Column(Float, default=0.0)
    version = Column(Integer, default=1)
    duration = Column(String(50), default="")
    budget = Column(String(100), default="")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
