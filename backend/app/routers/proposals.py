from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.database import get_db
from app.models.user import User
from app.models.research import Proposal
from app.models.agent_log import AgentLog
from app.schemas import ProposalGenerateRequest, ProposalUpdate, ProposalResponse
from app.utils.dependencies import get_current_user
from app.services.agent_service import agent_service

router = APIRouter(prefix="/api/proposals", tags=["Proposals"])


@router.get("", response_model=List[ProposalResponse])
async def list_proposals(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Proposal)
        .where(Proposal.user_id == current_user.id)
        .order_by(Proposal.created_at.desc())
    )
    proposals = result.scalars().all()
    return [ProposalResponse.model_validate(p) for p in proposals]


@router.post("/generate", response_model=ProposalResponse)
async def generate_proposal(
    data: ProposalGenerateRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """AI-powered proposal generation using Grant Writing Agent."""
    prompt = f"""Generate a grant proposal with:
Title: {data.title}
Funding Agency: {data.funding_agency}
Problem Statement: {data.problem_statement}
Methodology: {data.methodology}
Expected Impact: {data.expected_impact}
Duration: {data.duration}
Budget: {data.budget}
Writing Style: {data.writing_style}"""

    result = await agent_service.generate_proposal(prompt)

    proposal = Proposal(
        user_id=current_user.id,
        title=data.title,
        funding_agency=data.funding_agency,
        status="draft",
        content={
            "ai_generated": result["response"],
            "problem_statement": data.problem_statement,
            "methodology": data.methodology,
            "expected_impact": data.expected_impact,
        },
        duration=data.duration,
        budget=data.budget,
    )
    db.add(proposal)

    agent_log = AgentLog(
        user_id=current_user.id,
        agent_name="Grant Writing Agent",
        action=f"Generated proposal: {data.title}",
        status="completed",
        duration_ms=result["duration_ms"],
    )
    db.add(agent_log)

    await db.commit()
    await db.refresh(proposal)
    return ProposalResponse.model_validate(proposal)


@router.put("/{proposal_id}", response_model=ProposalResponse)
async def update_proposal(
    proposal_id: str,
    data: ProposalUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Proposal).where(Proposal.id == proposal_id, Proposal.user_id == current_user.id)
    )
    proposal = result.scalar_one_or_none()
    if not proposal:
        raise HTTPException(status_code=404, detail="Proposal not found")

    if data.title is not None:
        proposal.title = data.title
    if data.funding_agency is not None:
        proposal.funding_agency = data.funding_agency
    if data.status is not None:
        proposal.status = data.status
    if data.content is not None:
        proposal.content = data.content

    await db.commit()
    await db.refresh(proposal)
    return ProposalResponse.model_validate(proposal)


@router.delete("/{proposal_id}")
async def delete_proposal(
    proposal_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Proposal).where(Proposal.id == proposal_id, Proposal.user_id == current_user.id)
    )
    proposal = result.scalar_one_or_none()
    if not proposal:
        raise HTTPException(status_code=404, detail="Proposal not found")
    await db.delete(proposal)
    await db.commit()
    return {"message": "Proposal deleted"}
