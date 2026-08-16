# Coding standards for this repository

<!-- BEGIN GOVERNED SKILLS (managed by govctl) -->

## Coding standards (governed — enforced on every PR)

These standards are centrally governed. Violations fail the `governance-patterns`
and `governance-semantic` checks, so code that ignores them cannot merge.

Detailed, file-scoped rules live in `.github/instructions/`. In summary:

- **api-design-patterns** — Public HTTP API conventions — route versioning, the standard cursor pagination envelope, and response shape consistency. Use when adding or reviewing any externally-visible route.
- **error-handling** — How failures are represented, propagated and surfaced — typed domain errors, no swallowed exceptions, no internal detail in client responses. Use when writing or reviewing any try/catch, error class, exception filter or error response.
- **nestjs-conventions** — Structural conventions for NestJS services — controller/service/repository layering, DTO validation, and typed configuration. Use when writing or reviewing any Nest module, controller, service or provider.
- **security-baseline** — Non-negotiable security rules — no secrets in source, no SQL string interpolation, explicit authorisation on every mutating route. Use when writing or reviewing queries, route guards, or anything touching credentials.

These files are generated from `.governance/`, which is verified by hash on every
pull request. Editing them does not change what merges — it only makes the
suggestions disagree with the rules that are actually enforced, and `govctl sync`
overwrites them. To change a standard, open a pull request against the governance
registry.

<!-- END GOVERNED SKILLS (managed by govctl) -->
