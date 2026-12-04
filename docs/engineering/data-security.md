# Data and security guidance

Read `docs/db.md` before changing persistence. It defines the current PostgreSQL/TypeORM schema design; the running backend has no database integration yet. For API and authorization behavior, also read the relevant PRD and system-design chapters.

- Treat the PRD and database specification as requirements, not evidence that a feature is implemented.
- Use application validation and database constraints together. Keep schema changes in migrations when database integration is introduced; never rely on production ORM synchronization.
- The hosted database is Supabase PostgreSQL (Free tier initially), the system of record. Follow `SYSTEM_DESIGN.md` §17.2.1: NestJS owns APIs, identity and authorization; browsers reach data only through NestJS; Supabase Storage, Realtime and pgvector only behind adapters; all changes through TypeORM migrations; credentials and Supabase keys never in frontend code or Git; one pooled connection set per process; independent backups before production data, and upgrade before public launch if free-tier limits conflict with reliability, backup or privacy.
- Enforce authorization at the backend boundary. Protect private reports and personal information, including anonymous reporter identity.
- Hash passwords and verification/refresh tokens; never persist raw secrets.
- Keep status history and important audit records accurate and append-only where specified.
- Keep AI suggestions advisory. Core report submission must not depend on AI or email availability.
- Keep external storage, email, maps, and AI providers behind application-owned boundaries; their provider choices remain open where the specs say so.
- Do not choose unresolved retention, account deletion, provider, token, or role rules silently.
