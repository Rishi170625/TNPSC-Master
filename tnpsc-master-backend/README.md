# TNPSC Master — Backend (Phase 1: Project Setup + Auth)

Spring Boot 3 / Java 21 backend for the TNPSC Master exam-prep platform. This first phase
sets up the project skeleton and a complete JWT authentication system that the rest of the
modules (courses, mock tests, admin panel, etc.) will build on.

## What's included

```
src/main/java/com/tnpscmaster/
├── TnpscMasterBackendApplication.java
├── config/
│   └── SecurityConfig.java        # Security filter chain, CORS, RBAC rules
├── controller/
│   ├── AuthController.java        # /api/auth/register, /api/auth/login
│   └── TestController.java        # Sample public/authenticated/admin-only endpoints
├── dto/
│   ├── RegisterRequest.java
│   ├── LoginRequest.java
│   ├── AuthResponse.java
│   └── ErrorResponse.java
├── entity/
│   ├── User.java
│   └── ERole.java                 # ROLE_STUDENT, ROLE_FACULTY, ROLE_ADMIN
├── exception/
│   ├── ApiException.java
│   └── GlobalExceptionHandler.java
├── repository/
│   └── UserRepository.java
├── security/
│   ├── UserPrincipal.java         # UserDetails wrapper around User
│   ├── UserDetailsServiceImpl.java
│   ├── JwtService.java            # token generation/validation
│   ├── JwtAuthFilter.java         # per-request token check
│   └── JwtAuthEntryPoint.java     # JSON 401 response
└── service/
    └── AuthService.java
```

## How auth works

1. `POST /api/auth/register` — creates a `User` with role `ROLE_STUDENT`, password hashed
   with BCrypt, returns an access token + refresh token.
2. `POST /api/auth/login` — authenticates via Spring Security's `AuthenticationManager`,
   returns the same token pair.
3. Every other request passes through `JwtAuthFilter`, which reads the `Authorization: Bearer <token>`
   header, validates it, and populates the `SecurityContext` so `@AuthenticationPrincipal UserPrincipal`
   is available in controllers.
4. Role-based access is enforced in `SecurityConfig` (`/api/admin/**` requires `ROLE_ADMIN`, etc.)
   and can also be enforced per-method with `@PreAuthorize("hasAuthority('ROLE_ADMIN')")` since
   `@EnableMethodSecurity` is on.

## Running locally

1. Create a MySQL database:
   ```sql
   CREATE DATABASE tnpsc_master;
   ```
2. Copy `.env.example` to `.env` (or set the same variables in your shell / IDE run config) and
   fill in your DB password and a real JWT secret (32+ random bytes).
3. Run:
   ```bash
   mvn spring-boot:run
   ```
   Hibernate will auto-create the `users` table on startup (`ddl-auto: update`).

## Try it

```bash
# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Rishi Kumar","email":"rishi@example.com","password":"StrongPass123"}'

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"rishi@example.com","password":"StrongPass123"}'

# Call a protected endpoint
curl http://localhost:8080/api/me \
  -H "Authorization: Bearer <accessToken from above>"
```

## Database schema (Phase 2)

All entities from the spec's "Database Design" section are now modeled under
`entity/`, with a matching `JpaRepository` under `repository/` for each. Hibernate
will create the tables automatically on startup (`ddl-auto: update`).

```
User ──< MockTestAttempt >── MockTest ──< MockTestQuestion >── Question ──< QuestionOption
  │           │                  │                                  │
  │           └─< StudentAnswer ─┘                                  └─< Bookmark (polymorphic: QUESTION/NOTE/LESSON)
  │           └─< Result (1:1) │
  │                             └── Subject (optional, for SUBJECT_TEST)
  │
  ├─< Subscription >── Course ──< (M:N) ── Subject ──< Chapter ──< Question
  ├─< Payment ─── Course / Subscription                    ├──< Lesson
  ├─< Notification                                          └──< Note
  ├─< DiscussionPost ──< Comment
  └─< StudyPlan

CurrentAffair — standalone, not tied to a user
```

Design notes / deviations from a literal 1:1 reading of the spec:

- **Course vs Subject**: `Course` is the sellable bundle (e.g. "TNPSC Group I Complete
  Batch") tied to `Subscription`/`Payment`. `Subject` is the actual content taxonomy
  (General Tamil, Indian Polity, …) and is many-to-many with `Course` so the same
  subject can be reused across multiple exam-group courses.
- **Lesson vs Video**: the spec lists both "Lessons" (under Courses) and "Videos"
  (under Video Learning — live classes, playlists, watch history) as separate tables.
  These were merged into one `Lesson` entity (`live`, `playlistName` fields cover the
  video-learning use case) rather than duplicating a near-identical table. If the
  Video Learning module ends up needing genuinely different data (e.g. watch-history
  timestamps), that's a good candidate for its own `WatchHistory` entity later.
- **Bookmarks**: modeled as one generic table (`itemType` + `itemId`) instead of three
  nullable foreign keys, so it doesn't need a schema change every time something new
  becomes bookmarkable. Not FK-enforced at the DB level — worth revisiting if that
  matters for your integrity constraints.
- **Roles**: still an enum on `User` (`ROLE_STUDENT` / `ROLE_FACULTY` / `ROLE_ADMIN`)
  rather than a separate `Role` table, since TNPSC Master doesn't need dynamic/custom
  roles. Simpler migrations, same RBAC behavior.

## Not built yet (next phases)

- Forgot/reset password, email verification, refresh-token endpoint
- Faculty/Admin registration flow (currently all self-registrations are students;
  faculty/admin accounts should be provisioned by an admin, not open signup)
- Service + Controller layers for the new entities (repositories are in place;
  the CRUD/business-logic layer on top is the natural next phase)
- Rate limiting, request logging, OpenAPI docs

## Notes

- `ddl-auto: update` is convenient for development. Switch to Flyway/Liquibase migrations
  before production.
- The JWT secret in `application.yml` has a placeholder default — always override
  `JWT_SECRET` outside of local dev.
