# ADR 001 - Keep the stack that already ships

**Status:** Decided · 2026-12-04
**Needs:** nothing
**Owner:** the running repo
**Supersedes:** the placeholder row in `.work/decisions/README.md`

## Context

ClearBison already runs Next.js, FastAPI, and Docker Compose. This cycle adds a page. It does not pick a new stack.

## Decision

News is implemented in the existing `frontend/` and `backend/` trees. There is no new database, queue, or service. Hosting stays the current Compose setup on the LogicBison host. The site stays one public site with the existing English and Spanish client locale.

## Consequences

**Positive:**

- The page matches the current deploy path.

**Negative / trade-offs:**

- The cache lives in the API container filesystem. A recreate without a volume drops it until the next refresh.

## Alternatives considered

| Option | Why not |
|--------|---------|
| New service for news | The current API is the same shape LogicBison uses for this job |

## References

- `DOCS_TECH_STACK.md`
- `docker-compose.dev.yml`, `docker-compose.prd.yml`

## Next action

none — decision accepted and recorded
