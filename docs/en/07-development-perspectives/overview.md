# SDLC Security Perspectives

Security is not a pre-release gate—embedding it across **requirements, design, implementation, review, CI/CD, and operations** (Shift Left) minimizes rework and risk.

## Topics Covered

- [Threat Modeling Basics](/en/07-development-perspectives/threat-modeling)
- Secure Code Review Perspectives (coming soon)
- Secrets Management (API Keys, `.env`, Secrets Manager) (coming soon)
- CI/CD & DevSecOps (SAST / DAST / Secret Scanning) (coming soon)
- Logging, Monitoring & Incident Response (coming soon)

## Key Questions by Phase

| Phase | Key Questions |
| :--- | :--- |
| **Design** | Where are the trust boundaries, and which data is sensitive? |
| **Implementation** | Are input validation, authorization checks, and secret isolation in place? |
| **Review** | Are there missing AuthN/AuthZ checks or unintended data leaks in logs/responses? |
| **CI/CD** | Are vulnerable dependencies and leaked secrets automatically detected? |
