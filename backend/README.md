# Support Chatbot (Backend)

Учебный проект: API чат-бота поддержки сайта на FastAPI.

## Стек
- FastAPI (async эндпойнты)
- SQLAlchemy 2.0 (async)
- Alembic (миграции)
- JWT (python-jose)
- Хэширование паролей (passlib + bcrypt)
- Pytest + httpx (тесты)

## Быстрый старт

### 1) Установка зависимостей
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/Mac: source .venv/bin/activate
pip install -r requirements.txt
```

### 2) Применение миграций
Для Alembic используем синхронный SQLite URL:
```bash
set DATABASE_URL_SYNC=sqlite:///./app.db
alembic -c alembic.ini upgrade head
```

### 3) Запуск API
```bash
uvicorn app.main:app --reload --port 8000
```

Swagger: откройте `/docs`.

## Основные запросы

### Регистрация
`POST /auth/register`
```json
{"email":"user@example.com","password":"secret123"}
```

### Логин
`POST /auth/login` -> вернёт `access_token`

### Создать сессию
`POST /chat/session` (Authorization: Bearer <token>)

### Отправить сообщение
`POST /chat/message`
```json
{"session_id": 1, "text":"Привет"}
```

### История
`GET /chat/history/1`

## Тесты
```bash
pytest -q
```


### Совместимость с Python 3.13 и 3.14
Проект проверен на совместимость с Python **3.13** и **3.14**. Для Python 3.14 критично использовать Pydantic версии **2.12+** и Uvicorn версии **0.37+** (они подтягиваются автоматически через `requirements.txt`).
