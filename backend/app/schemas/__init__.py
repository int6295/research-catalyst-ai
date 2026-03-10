from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


# Auth schemas
class UserSignup(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    institution: Optional[str] = ""
    department: Optional[str] = ""


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: dict


class UserResponse(BaseModel):
    id: str
    email: str
    full_name: str
    institution: str
    department: str
    role: str
    bio: str
    avatar_url: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

    @classmethod
    def model_validate(cls, obj, **kwargs):
        return cls(
            id=str(obj.id),
            email=obj.email,
            full_name=obj.full_name,
            institution=obj.institution or "",
            department=obj.department or "",
            role=obj.role or "",
            bio=obj.bio or "",
            avatar_url=obj.avatar_url or "",
            created_at=obj.created_at,
            updated_at=obj.updated_at,
        )


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    institution: Optional[str] = None
    department: Optional[str] = None
    role: Optional[str] = None
    bio: Optional[str] = None


# Paper schemas
class PaperSearchRequest(BaseModel):
    query: str
    source: Optional[str] = "All"
    limit: Optional[int] = 20


class PaperCreate(BaseModel):
    title: str
    authors: List[str] = []
    abstract: Optional[str] = ""
    source: Optional[str] = ""
    venue: Optional[str] = ""
    year: Optional[int] = 2024
    citations: Optional[int] = 0
    doi: Optional[str] = ""
    tags: List[str] = []
    relevance_score: Optional[float] = 0.0


class PaperResponse(BaseModel):
    id: str
    user_id: str
    title: str
    authors: List[str]
    abstract: str
    source: str
    venue: str
    year: int
    citations: int
    doi: str
    tags: List[str]
    relevance_score: float
    created_at: datetime

    class Config:
        from_attributes = True

    @classmethod
    def model_validate(cls, obj, **kwargs):
        return cls(
            id=str(obj.id),
            user_id=str(obj.user_id),
            title=obj.title,
            authors=obj.authors or [],
            abstract=obj.abstract or "",
            source=obj.source or "",
            venue=obj.venue or "",
            year=obj.year or 2024,
            citations=obj.citations or 0,
            doi=obj.doi or "",
            tags=obj.tags or [],
            relevance_score=obj.relevance_score or 0.0,
            created_at=obj.created_at,
        )


# Gap schemas
class GapIdentifyRequest(BaseModel):
    topic: str
    context: Optional[str] = ""


class GapResponse(BaseModel):
    id: str
    user_id: str
    title: str
    description: str
    opportunity_score: float
    related_papers: List[str]
    research_questions: List[str]
    domain: str
    created_at: datetime

    class Config:
        from_attributes = True

    @classmethod
    def model_validate(cls, obj, **kwargs):
        return cls(
            id=str(obj.id),
            user_id=str(obj.user_id),
            title=obj.title,
            description=obj.description or "",
            opportunity_score=obj.opportunity_score or 0.0,
            related_papers=obj.related_papers or [],
            research_questions=obj.research_questions or [],
            domain=obj.domain or "",
            created_at=obj.created_at,
        )


# Proposal schemas
class ProposalGenerateRequest(BaseModel):
    title: str
    funding_agency: str = "NSF"
    problem_statement: str = ""
    methodology: str = ""
    expected_impact: str = ""
    duration: str = "3 Years"
    budget: str = "$750,000"
    writing_style: str = "Formal Academic"


class ProposalUpdate(BaseModel):
    title: Optional[str] = None
    funding_agency: Optional[str] = None
    status: Optional[str] = None
    content: Optional[dict] = None


class ProposalResponse(BaseModel):
    id: str
    user_id: str
    title: str
    funding_agency: str
    status: str
    content: dict
    novelty_score: float
    version: int
    duration: str
    budget: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

    @classmethod
    def model_validate(cls, obj, **kwargs):
        return cls(
            id=str(obj.id),
            user_id=str(obj.user_id),
            title=obj.title,
            funding_agency=obj.funding_agency or "",
            status=obj.status or "draft",
            content=obj.content or {},
            novelty_score=obj.novelty_score or 0.0,
            version=obj.version or 1,
            duration=obj.duration or "",
            budget=obj.budget or "",
            created_at=obj.created_at,
            updated_at=obj.updated_at,
        )


# Agent schemas
class AgentLogResponse(BaseModel):
    id: str
    user_id: str
    agent_name: str
    action: str
    status: str
    details: str
    duration_ms: int
    created_at: datetime

    class Config:
        from_attributes = True

    @classmethod
    def model_validate(cls, obj, **kwargs):
        return cls(
            id=str(obj.id),
            user_id=str(obj.user_id),
            agent_name=obj.agent_name,
            action=obj.action,
            status=obj.status or "completed",
            details=obj.details or "",
            duration_ms=obj.duration_ms or 0,
            created_at=obj.created_at,
        )
