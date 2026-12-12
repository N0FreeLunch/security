# CI/CD & Supply Chain Security Overview

Defenses against attacks targeting build pipelines and third-party open-source dependencies.

## Topics Covered

- Secrets Management & Secret Scanning (e.g., Gitleaks) (coming soon)
- SAST / DAST / Dependency Vulnerability Scanning (coming soon)
- Hardening GitHub Actions (OIDC, SHA Pinning, Least-Privilege `GITHUB_TOKEN`) (coming soon)

## Pipeline Priorities

1. **Pin Third-Party Actions**: Pin external Actions to full commit SHAs rather than mutable tags (like `@v4`).
2. **Least-Privilege Tokens**: Explicitly declare minimal `permissions` for each workflow instead of relying on broad defaults.
3. **Automated Secret Detection**: Run secret scanning on pre-commit hooks and pull requests.
