Backend: 
# ArchBoard

A collaborative system-design board with an AI reviewer. Drag architecture
components (API Gateway, Service, Database, Cache, Queue, Load Balancer) onto
a canvas, connect them, and save the board.

🚧 Work in progress. Milestone 1 (Board CRUD API) is done.

## Tech stack
- **Backend:** Java 17, Spring Boot 4, Spring Data JPA, Flyway, Bean Validation
- **Database:** PostgreSQL 16 (Docker)
- **Frontend:** React + TypeScript + React Flow (coming next)

## Run locally

Prerequisites: Java 17+, Docker

```bash
# 1. Start Postgres
docker compose up -d

# 2. Run the backend (from backend/)
./mvnw spring-boot:run

# 3. Run tests
./mvnw test
```

The API runs at `http://localhost:8080`.

## API

| Method | Path | Description |
|---|---|---|
| POST | `/api/boards` | Create a board → 201 |
| GET | `/api/boards` | List boards, newest first |
| GET | `/api/boards/{id}` | Get one board → 404 if missing |
| PUT | `/api/boards/{id}` | Update; send the `version` you loaded → 409 if stale |
| DELETE | `/api/boards/{id}` | Delete → 204 |

Errors use the standard Problem Details format (RFC 9457).

## Key design decision: optimistic locking

<!-- Write this in your own words. Cover:
     - the problem: two tabs save the same board, the second overwrites the first
     - the fix: each board has a version; the client sends back the version it loaded
     - what happens on a stale save: 409 Conflict instead of silently losing work
     - why optimistic and not pessimistic locking: no locks held, conflicts are rare -->

## Roadmap
- [x] Board CRUD API with optimistic locking
- [ ] React Flow canvas with drag-and-drop
- [ ] Real-time collaboration (WebSockets + Yjs)
- [ ] Horizontal scaling with Redis pub/sub
- [ ] AI design review
- [ ] Auth + deployment
