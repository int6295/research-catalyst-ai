from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.database import init_db
from app.routers import auth, users, papers, gaps, proposals, agents, chat
from app.routers import trends, methodology, novelty, rag, crew


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create tables on startup
    await init_db()
    yield


app = FastAPI(
    title="Research Catalyst AI",
    description="AI-Powered Academic Research Assistant & Grant Proposal Generator",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS — allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173", "http://localhost:8080", "http://127.0.0.1:8080"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register all routers
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(papers.router)
app.include_router(gaps.router)
app.include_router(proposals.router)
app.include_router(agents.router)
app.include_router(chat.router)
app.include_router(trends.router)
app.include_router(methodology.router)
app.include_router(novelty.router)
app.include_router(rag.router)
app.include_router(crew.router)


@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "version": "1.0.0", "service": "Research Catalyst AI"}
