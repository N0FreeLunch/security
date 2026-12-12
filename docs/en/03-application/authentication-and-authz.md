# AuthN & AuthZ (OAuth2 / OIDC / JWT)

## Overview (Why It Matters)

Flaws in authentication (AuthN) and authorization (AuthZ) lead directly to account takeover and privilege escalation (such as BOLA / IDOR).

## Threats & Risks

::: danger Bad Pattern
- Skipping JWT signature verification or allowing `alg: "none"`
- Trusting client-supplied `user_id` or `role` values without verifying resource ownership
- Storing access tokens in `localStorage`, exposing them to theft via XSS
:::

## Mitigations & Best Practices

::: tip Good Pattern
- **Use Standard Protocols & Proven Libraries**: Avoid custom auth/crypto implementations; use standard OIDC / OAuth 2.1 flows (Authorization Code + PKCE).
- **Secure Token Storage**: For browser apps, prefer Cookie-based sessions with `HttpOnly`, `Secure`, and `SameSite=Lax/Strict`.
- **Object-Level Authorization**: On every read, update, or delete, verify both the user's role and ownership of the target resource on the server.
:::

## Development Checkpoints

- [ ] Do all new API endpoints enforce both authentication middleware and authorization checks?
- [ ] Does JWT validation verify `alg`, `iss`, `aud`, and `exp`?
- [ ] Are active sessions invalidated on password reset or token revocation?
