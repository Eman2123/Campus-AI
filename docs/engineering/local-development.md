# Local development workflow

See the root README for the full installation commands. This page describes a repeatable day-to-day workflow.

## Suggested sequence
1. Pull the latest default branch.
2. Create a focused feature branch.
3. Start PostgreSQL with pgvector and configure backend environment variables.
4. Apply Alembic migrations.
5. Start FastAPI and confirm the health endpoint responds.
6. Install frontend dependencies and start Next.js.
7. Make one focused change at a time.
8. Run the relevant tests and frontend checks before committing.

## Troubleshooting basics
- Confirm the database is reachable before debugging API persistence errors.
- Check that the frontend API base URL points to the local backend.
- Verify optional provider keys only when testing the integration that needs them.
- Inspect backend logs for the request ID rather than sharing raw credentials or full user content.

Keep local environment files untracked and use synthetic accounts and documents for development.