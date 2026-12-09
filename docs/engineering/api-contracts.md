# API contract conventions

FastAPI exposes the backend contract under `/api` and interactive documentation under `/docs`.

## Contract guidelines
- Use Pydantic schemas for request validation and response shaping.
- Keep response fields stable; introduce breaking changes deliberately.
- Return appropriate HTTP status codes and actionable validation messages.
- Paginate potentially large collections such as admin user lists.
- Use consistent timestamp formats and timezone-aware datetimes.
- Keep internal exception details out of public responses.

## Frontend integration
Use the shared frontend API modules rather than scattering raw fetch calls through components. Handle loading, empty, success, and error states explicitly.