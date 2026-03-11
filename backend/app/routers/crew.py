from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import os
import asyncio
from concurrent.futures import ThreadPoolExecutor

# Make sure we don't crash if CrewAI takes time to install
try:
    from crewai import Agent, Task, Crew, Process
    from langchain_groq import ChatGroq
    CREWAI_AVAILABLE = True
except ImportError:
    CREWAI_AVAILABLE = False

from app.config import settings

router = APIRouter(prefix="/api/crew", tags=["Autonomous Crew"])

class CrewRequest(BaseModel):
    topic: str

# Use a ThreadPoolExecutor to run Crew tasks because CrewAI is synchronous and takes time
executor = ThreadPoolExecutor(max_workers=2)

def run_crew(topic: str):
    import os
    os.environ["GROQ_API_KEY"] = settings.GROQ_API_KEY
    
    llm = "groq/llama-3.1-8b-instant"

    # 1. Trend Analyst
    trend_analyst = Agent(
        role='Senior Research Trend Analyst',
        goal=f'Identify emerging trends and trajectories regarding {topic}.',
        backstory='You are an expert at scanning the academic landscape and spotting what is gaining traction.',
        verbose=True,
        allow_delegation=False,
        max_iter=1,
        llm=llm
    )

    # 2. Gap Finder
    gap_finder = Agent(
        role='Academic Gap Strategist',
        goal=f'Analyze the trends identified and pinpoint critical unexplored research gaps in {topic}.',
        backstory='You are a visionary researcher known for finding the missing pieces in current scientific literature.',
        verbose=True,
        allow_delegation=False,
        max_iter=1,
        llm=llm
    )

    # 3. Grant Writer
    grant_writer = Agent(
        role='Expert Grant Proposal Writer',
        goal=f'Take the identified gaps and draft a compelling, actionable research proposal for {topic}.',
        backstory='You have secured millions in funding by turning abstract research gaps into concrete, persuasive proposals.',
        verbose=True,
        allow_delegation=False,
        max_iter=1,
        llm=llm
    )

    # Tasks
    task1 = Task(
        description=f'Analyze current trends and future trajectories in the field of: {topic}. Output a comprehensive summary.',
        expected_output='A detailed report on the top 3 emerging trends in the field.',
        agent=trend_analyst
    )

    task2 = Task(
        description=f'Based on the trends report from the first task, identify 2 major research gaps that have not been adequately explored in {topic}. Do not just list gaps randomly, make sure they are sequentially derived from the trends!',
        expected_output='A list of 2 clear research gaps with a rationale for why they are important.',
        agent=gap_finder
    )

    task3 = Task(
        description=f'Based on the identified gaps from the second task, draft a short, formal grant proposal abstract addressing one of the exact gaps in {topic}.',
        expected_output='A professional grant proposal abstract (max 400 words) with title, problem statement, and proposed approach.',
        agent=grant_writer
    )

    crew = Crew(
        agents=[trend_analyst, gap_finder, grant_writer],
        tasks=[task1, task2, task3],
        process=Process.sequential,
        verbose=True
    )

    result = crew.kickoff()
    return str(result)

@router.post("/synthesize")
async def synthesize_research(request: CrewRequest):
    if not settings.GROQ_API_KEY:
        raise HTTPException(status_code=500, detail="GROQ_API_KEY is missing.")
    if not CREWAI_AVAILABLE:
        raise HTTPException(status_code=500, detail="CrewAI is currently installing or failed to load. Please wait a moment and restart the backend.")
        
    try:
        loop = asyncio.get_event_loop()
        # CrewAI blocks the main thread, so we run it in an executor pool
        final_result = await loop.run_in_executor(executor, run_crew, request.topic)
        return {"result": final_result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
