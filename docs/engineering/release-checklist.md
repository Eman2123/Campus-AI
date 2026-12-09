# Release readiness checklist

## Code and data
- [ ] Changes are reviewed and focused.
- [ ] Relevant automated tests pass.
- [ ] Database migrations have been reviewed and tested.
- [ ] Environment variable changes are documented.
- [ ] No secrets or private student data are included.

## Security and reliability
- [ ] Authentication and authorization paths are checked.
- [ ] Upload and input validation are covered.
- [ ] External provider failures have safe handling.
- [ ] Health and readiness endpoints behave as expected.
- [ ] Logs avoid sensitive payloads.

## Product verification
- [ ] Sign-up, sign-in, and logout work.
- [ ] Core chat and agent workflows work.
- [ ] Document upload and deletion work.
- [ ] Planner and calendar flows work.
- [ ] Admin-only pages remain restricted.
- [ ] Mobile and desktop layouts are reviewed.

## Rollout
- [ ] Deploy backend and frontend in the documented order.
- [ ] Verify production health checks.
- [ ] Smoke-test critical flows.
- [ ] Monitor errors after release.