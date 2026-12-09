# Testing strategy

Tests should protect behavior, not implementation details.

## Backend
- Unit-test pure helpers and validation rules.
- Test API routes for authentication, authorization, status codes, and response shape.
- Cover agent routing with deterministic inputs and mocked model calls.
- Test document ownership boundaries and retrieval filters.
- Exercise migrations against a disposable PostgreSQL database where practical.

## Frontend
- Type-check TypeScript and run the production build.
- Test shared API adapters and user-facing states.
- Cover important authentication and navigation flows.
- Add accessibility checks for interactive controls.

## Before opening a pull request
Run the focused tests for the changed area, then the repository's full CI checks when practical. Record any skipped checks and why they could not run.