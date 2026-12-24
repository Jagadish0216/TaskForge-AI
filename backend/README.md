# TaskForge AI — Backend

Spring Boot 3.3.4 / Java 17 REST API: stateless JWT auth (BCrypt passwords),
project/task/Kanban modules, role-based project authorization, Gemini AI
integration, admin and analytics endpoints. MySQL-compatible database
(TiDB Cloud Starter in production, H2 available for local dev).

## Run locally

Requires JDK 17+.

```bash
./mvnw spring-boot:run     # Windows: .\mvnw.cmd spring-boot:run
./mvnw test                # 54 unit tests across 12 classes
```

Required environment (see `.env.example`): `JWT_SECRET` (no default — the app
will not start without it), datasource URL/username/password, and optionally
`GEMINI_API_KEY`, `GOOGLE_CLIENT_ID`, `CORS_ALLOWED_ORIGINS`,
`APP_SEED_DEMO_DATA=true` to seed the demo dataset.

Swagger UI is served at `/api/v1/swagger-ui.html` when running.
See the [root README](../README.md) for architecture, demo accounts and deployment.
