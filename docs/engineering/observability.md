# Observability

Useful operational signals help distinguish application errors from provider or infrastructure failures.

## Recommended signals
- Request count, latency, and error rate by route.
- Authentication failures and rate-limit responses.
- Agent routing outcomes and workflow duration.
- LLM provider latency, timeouts, and retry counts.
- Document ingestion failures and processing duration.
- Database connection failures and slow queries.
- Scheduler execution and reminder delivery outcomes.

## Logging
Use structured logs with a request or correlation ID. Redact credentials, tokens, uploaded content, email addresses where unnecessary, and other personal data. Prefer event metadata over logging full prompts or document text.

## Health checks
Liveness should indicate whether the process is running. Readiness should additionally verify critical dependencies required to serve requests.