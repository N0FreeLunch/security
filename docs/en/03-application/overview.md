# Application Security Overview

The application layer addresses risks directly tied to code and design, including user input, external API data, authentication/authorization logic, and third-party dependencies.

## Topics Covered

- [AuthN & AuthZ (OAuth2 / OIDC / JWT)](/en/03-application/authentication-and-authz)
- [API Security & Abuse Prevention (Masking, Multi-Key, Detection)](/en/03-application/api-security-and-abuse-prevention)
- Input Validation & Injection Defenses (SQLi / XSS / SSRF) (coming soon)
- Frontend Security (CSP / CSRF / Cookie Attributes) (coming soon)
- Supply Chain & Dependency Management (SBOM / Dependabot) (coming soon)

## Core Implementation Mindset

1. **Never Trust External Input**: Validate not only request parameters, but also HTTP headers, webhooks, and external API responses.
2. **Enforce Authorization Server-Side**: Hiding UI buttons is not security. Every endpoint must verify *who* can access *which* resource.
3. **Do Not Expose Internal Errors**: Return generic messages to clients and log detailed stack traces only on the server.
