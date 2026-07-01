import ssl
from collections.abc import AsyncGenerator, Generator
from contextlib import contextmanager

from sqlalchemy import create_engine
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.settings import settings


class Base(DeclarativeBase):
    pass


def _build_async_db_url() -> str:
    """
    Builds the async database url from the sync settings.DATABASE_URL.
    """
    base_url = settings.DATABASE_URL

    if "sqlite" in base_url and "aiosqlite" not in base_url:
        return base_url.replace("sqlite://", "sqlite+aiosqlite://")

    elif "postgresql" in base_url and "asyncpg" not in base_url:
        return base_url.replace("postgresql://", "postgresql+asyncpg://")

    return base_url


def _build_sync_db_url() -> str:
    """
    Builds the sync database url from the async settings.DATABASE_URL.
    """
    base_url = settings.DATABASE_URL

    # Remove async drivers and use sync equivalents
    if "aiosqlite" in base_url:
        return base_url.replace("sqlite+aiosqlite://", "sqlite://")

    elif "asyncpg" in base_url:
        return base_url.replace("postgresql+asyncpg://", "postgresql://")

    return base_url


def _get_async_connect_args() -> dict[str, object]:
    """
    Get connection arguments for asyncpg, including SSL for Azure PostgreSQL.
    """
    if settings.DB_HOST and "azure" in settings.DB_HOST:
        # Azure PostgreSQL requires SSL
        ssl_context = ssl.create_default_context()
        ssl_context.check_hostname = False
        ssl_context.verify_mode = ssl.CERT_NONE
        return {"ssl": ssl_context}
    return {}


def _get_sync_connect_args() -> dict[str, object]:
    """
    Get connection arguments for psycopg2, including SSL for Azure PostgreSQL.
    """
    if settings.DB_HOST and "azure" in settings.DB_HOST:
        return {"sslmode": "require"}
    return {}


# Async Engine (Standard User/Passwort Auth)
engine = create_async_engine(
    _build_async_db_url(),
    echo=False,
    connect_args=_get_async_connect_args(),
)


async def get_session() -> AsyncGenerator[AsyncSession, None]:
    """
    Async database session generator for handling concurrent connections.
    """
    async with AsyncSession(engine) as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise


# Sync Engine
sync_engine = create_engine(
    _build_sync_db_url(),
    echo=False,
    connect_args=_get_sync_connect_args(),
)

# Sync Session Factory
SessionLocal = sessionmaker(
    bind=sync_engine,
    class_=Session,
    expire_on_commit=False,
)


@contextmanager
def get_sync_session() -> Generator[Session, None, None]:
    """
    Sync database session context manager for handling connections.
    """
    session = SessionLocal()
    try:
        yield session
        session.commit()
    except Exception:
        session.rollback()
        raise
    finally:
        session.close()
