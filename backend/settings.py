from pydantic_settings import BaseSettings
from pydantic import Field
from typing import List


class Settings(BaseSettings):
    app_name: str = Field(default="Digital Wellbeing Backend")
    debug: bool = Field(default=True)

    # SQLite (async) by default
    database_url: str = Field(default="sqlite+aiosqlite:///./data.db")

    # CORS
    cors_origins: List[str] = Field(default_factory=lambda: ["*"])


settings = Settings()


