# Architecture overview

Campus AI separates the student-facing experience from the API and persistence layers.

## Request path
1. The Next.js application collects a student action.
2. The frontend API client attaches the current authentication context.
3. FastAPI validates the request and applies route-level authorization and rate limits.
4. The relevant service or LangGraph workflow performs the operation.
5. SQLAlchemy persists durable application data in PostgreSQL; pgvector stores document embeddings.
6. The API returns JSON or streams chat events to the frontend.

## Boundaries
- `frontend/`: pages, reusable components, client-side state, and API adapters.
- `backend/app/api/`: HTTP contracts and dependency wiring.
- `backend/app/agents/`: intent routing and specialist agent workflows.
- `backend/app/core/`: shared infrastructure such as configuration, database access, security, and integrations.
- `backend/app/models/` and `schemas/`: persistence models and validated API shapes.

Keep business rules out of UI components and keep HTTP concerns out of agent implementations where practical.