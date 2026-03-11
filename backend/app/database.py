import os
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import DeclarativeBase
from app.config import settings

# Determine database URL
db_url = settings.DATABASE_URL

# Try to use PostgreSQL if asyncpg is available, otherwise fallback to SQLite
use_postgres = db_url.startswith("postgresql")

if use_postgres:
    try:
        import asyncpg  # noqa: F401
        # asyncpg available — use PostgreSQL
        engine = create_async_engine(
            db_url,
            echo=False,
            connect_args={"prepared_statement_cache_size": 0, "statement_cache_size": 0},
        )
    except ImportError:
        # asyncpg not installed — fallback to SQLite
        print("asyncpg not installed — using SQLite for local development")
        db_url = "sqlite+aiosqlite:///./research_catalyst.db"
        use_postgres = False
        engine = create_async_engine(db_url, echo=False)
else:
    engine = create_async_engine(db_url, echo=False)

async_session = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


async def get_db():
    async with async_session() as session:
        try:
            yield session
        finally:
            await session.close()


async def init_db():
    """Create all tables. Import models first so Base.metadata knows about them."""
    try:
        # Import all models to register them with Base.metadata
        import app.models  # noqa: F401

        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        print("Database tables created successfully")
    except Exception as e:
        print(f"Database init failed: {e}")
        print("   The server will still start -- database features won't work until fixed.")
