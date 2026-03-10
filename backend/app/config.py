from pydantic_settings import BaseSettings
from dotenv import load_dotenv

load_dotenv()


class Settings(BaseSettings):
    # Supabase
    SUPABASE_URL: str = ""
    SUPABASE_ANON_KEY: str = ""
    SUPABASE_SERVICE_ROLE_KEY: str = ""
    SUPABASE_JWT_SECRET: str = ""

    # Database — Supabase PostgreSQL connection string
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/research_catalyst"

    # CORS
    CORS_ORIGINS: str = "http://localhost:5173"

    # Gemini AI (for AI agents)
    GEMINI_API_KEY: str = ""

    class Config:
        env_file = ".env"


settings = Settings()
