# Authentication and session handling

Campus AI supports email/password authentication and optional Google sign-in.

## Security principles
- Passwords must only be stored as secure password hashes.
- Access tokens must be signed with a strong secret and have bounded lifetimes.
- Validate token claims and reject expired or malformed tokens.
- Apply authorization checks on the server for every protected resource.
- Do not trust a user ID supplied by the browser when determining resource ownership.
- Password reset tokens should be short-lived, single-use, and stored safely.
- Never log passwords, raw tokens, or authorization headers.

## Session UX
The frontend should handle expired sessions predictably, clear local authentication state on logout, and direct the user to sign in again without exposing internal API errors.