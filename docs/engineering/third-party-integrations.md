# Third-party integrations

Campus AI can connect to external providers for language models, email, voice, Google sign-in, and cloud file workflows.

## Integration boundaries
- Wrap provider-specific calls behind small service modules.
- Set explicit connection and request timeouts.
- Retry only transient failures and use bounded backoff.
- Avoid retrying non-idempotent actions without an idempotency strategy.
- Validate provider responses before using them in application workflows.
- Keep provider credentials in deployment secrets.

## Degraded mode
Optional integrations should fail with clear, user-safe messages. Development mode may use documented placeholders, but production should not silently present placeholder output as a successful AI result.