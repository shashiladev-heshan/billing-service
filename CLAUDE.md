# CLAUDE.md

<!-- BEGIN GOVERNED SKILLS (managed by govctl) -->

## Coding standards (governed — enforced on every PR)

This project follows centrally managed standards. The full rules are loaded as
skills from `.claude/skills/`; read the relevant one before writing code.

- **api-design-patterns** — Public HTTP API conventions — route versioning, the standard cursor pagination envelope, and response shape consistency. Use when adding or reviewing any externally-visible route.
- **error-handling** — How failures are represented, propagated and surfaced — typed domain errors, no swallowed exceptions, no internal detail in client responses. Use when writing or reviewing any try/catch, error class, exception filter or error response.
- **nestjs-conventions** — Structural conventions for NestJS services — controller/service/repository layering, DTO validation, and typed configuration. Use when writing or reviewing any Nest module, controller, service or provider.
- **security-baseline** — Non-negotiable security rules — no secrets in source, no SQL string interpolation, explicit authorisation on every mutating route. Use when writing or reviewing queries, route guards, or anything touching credentials.

Do not edit `.governance/`. It is verified by hash on every pull request and local
edits are rejected at merge time.

`.claude/skills/` and `.github/instructions/` are generated projections of it. They
are not verified, so editing them changes nothing about what merges — it only makes
the assistant's advice disagree with the rules that are actually enforced. Both are
overwritten by `govctl sync`.

<!-- END GOVERNED SKILLS (managed by govctl) -->
