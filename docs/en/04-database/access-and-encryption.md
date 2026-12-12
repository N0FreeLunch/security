# Access Control, Least Privilege & Encryption (DB)

## Overview (Why It Matters)

Even if the application or authentication layer is compromised, proper database privilege separation and encryption limit the blast radius.

## Threats & Risks

::: danger Bad Pattern
- Connecting from the application using a DB superuser (`postgres` / `root`)
- Allowing unencrypted connections (`sslmode=disable`) in production
- Copying production DB dumps into dev/local environments without data masking
:::

## Mitigations & Best Practices

::: tip Good Pattern
- **Role Separation**: Separate `migration_user` (DDL allowed) from `app_user` (DML only on required tables).
- **Enforce TLS**: Reject non-TLS connections on the DB server and verify certificates (e.g., `verify-full`).
- **Layered Encryption**: Combine storage-level encryption (for disk/snapshot protection) with application- or column-level encryption for highly sensitive fields (national IDs, payment data).
:::

## Development Checkpoints

- [ ] Is the runtime DB user free of `SUPERUSER` and unnecessary DDL privileges?
- [ ] Is TLS enforced for all production DB connections?
- [ ] Are dev/test datasets free of unmasked production PII?
