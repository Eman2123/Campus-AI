# Rate limiting considerations

Rate limits protect expensive or abuse-prone endpoints such as sign-up, sign-in, password reset, file upload, and model-backed chat.

## Operational guidance
- Key limits by the actual client IP and, where appropriate, authenticated account.
- Configure trusted proxy headers only when the hosting platform safely overwrites forwarded headers.
- Return HTTP 429 with a clear retry hint when available.
- Keep limits configurable so they can be tuned without code changes.
- Monitor repeated limit hits to identify abuse and accidental lockouts.

The current in-process limiter is suitable for a single application instance. Multiple instances require a shared store such as Redis to enforce consistent limits across workers.