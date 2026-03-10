from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.database import get_db
from app.models.user import User
from app.models.research import Paper
from app.models.agent_log import AgentLog
from app.schemas import PaperSearchRequest, PaperCreate, PaperResponse
from app.utils.dependencies import get_current_user
from app.services.agent_service import agent_service

router = APIRouter(prefix="/api/papers", tags=["Papers"])


@router.get("", response_model=List[PaperResponse])
async def list_papers(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Paper).where(Paper.user_id == current_user.id).order_by(Paper.created_at.desc())
    )
    papers = result.scalars().all()
    return [PaperResponse.model_validate(p) for p in papers]


@router.post("/search", response_model=List[PaperResponse])
async def search_papers(
    data: PaperSearchRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """AI-powered paper search using Literature Mining Agent."""
    # Call the Literature Mining Agent
    result = await agent_service.search_literature(data.query, context=f"Source filter: {data.source}")

    # Log the agent activity
    agent_log = AgentLog(
        user_id=current_user.id,
        agent_name="Literature Mining Agent",
        action=f"Searched for: {data.query}",
        status="completed",
        duration_ms=result["duration_ms"],
    )
    db.add(agent_log)
    await db.commit()

    # Return existing saved papers matching the query
    query_filter = Paper.user_id == current_user.id
    if data.query:
        query_filter = query_filter & Paper.title.ilike(f"%{data.query}%")
    db_result = await db.execute(select(Paper).where(query_filter).limit(data.limit))
    papers = db_result.scalars().all()
    return [PaperResponse.model_validate(p) for p in papers]


@router.post("", response_model=PaperResponse)
async def save_paper(
    data: PaperCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    paper = Paper(
        user_id=current_user.id,
        title=data.title,
        authors=data.authors,
        abstract=data.abstract,
        source=data.source,
        venue=data.venue,
        year=data.year,
        citations=data.citations,
        doi=data.doi,
        tags=data.tags,
        relevance_score=data.relevance_score,
    )
    db.add(paper)
    await db.commit()
    await db.refresh(paper)
    return PaperResponse.model_validate(paper)


@router.delete("/{paper_id}")
async def delete_paper(
    paper_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Paper).where(Paper.id == paper_id, Paper.user_id == current_user.id)
    )
    paper = result.scalar_one_or_none()
    if not paper:
        raise HTTPException(status_code=404, detail="Paper not found")
    await db.delete(paper)
    await db.commit()
    return {"message": "Paper deleted"}
