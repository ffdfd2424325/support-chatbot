from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Конфигурация приложения.

    Все параметры можно переопределить через переменные окружения.
    """

    # SQLite выбран намеренно: проще разворачивать и защищать на показе.
    # При желании можно заменить на PostgreSQL, сменив DATABASE_URL.
    DATABASE_URL: str = "sqlite+aiosqlite:///./app.db"

    # JWT
    SECRET_KEY: str = "CHANGE_ME__PLEASE__IN_PROD"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 1 сутки

    # CORS: в учебных проектах часто нужен доступ с фронта на другом порту
    CORS_ALLOW_ORIGINS: str = "*"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()
