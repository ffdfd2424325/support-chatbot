# Импорты нужны, чтобы Alembic "видел" модели через Base.metadata
from app.models.user import User  # noqa: F401
from app.models.session import ChatSession  # noqa: F401
from app.models.message import Message  # noqa: F401
