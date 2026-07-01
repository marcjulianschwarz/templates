from functools import cached_property
from typing import ClassVar, Literal

from pydantic import PostgresDsn, computed_field
from pydantic_settings import BaseSettings, SettingsConfigDict

Environment = Literal["LOCAL", "DEV", "PROD"]


class Settings(BaseSettings):
    """Application settings, loaded from environment variables and a .env file.

    Environment variables take precedence over values in .env. See .env.example
    for the supported keys.
    """

    model_config: ClassVar[SettingsConfigDict] = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    APP_NAME: str = "fastapi-backend"
    IMAGE_TAG: str = ""

    CORS_ALLOWED_ORIGINS: str = "*"

    # Runtime
    ENVIRONMENT: Environment = "LOCAL"
    DEBUG: bool = False

    # DB
    DB_USER: str = "postgres"
    DB_PASSWORD: str = "postgres"
    DB_NAME: str = "app"
    DB_HOST: str = "localhost"
    DB_PORT: int = 5432

    @computed_field
    @cached_property
    def DATABASE_URL(self) -> str:
        """SQLAlchemy / Alembic async connection URL."""
        return str(
            PostgresDsn.build(
                scheme="postgresql+psycopg",
                username=self.DB_USER,
                password=self.DB_PASSWORD,
                host=self.DB_HOST,
                port=self.DB_PORT,
                path=self.DB_NAME,
            )
        )


settings = Settings()
