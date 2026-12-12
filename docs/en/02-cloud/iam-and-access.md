# IAM & Access Control

## Overview (Why It Matters)

Many cloud security incidents stem from over-privileged IAM identities or leaked long-lived static access keys.

## Threats & Risks

::: danger Bad Pattern
- Using the root account for day-to-day operations
- Issuing long-lived static access keys (e.g., `AWS_ACCESS_KEY_ID`) and storing them in CI/CD or local machines
- Granting wildcard permissions such as `Action: "*"` and `Resource: "*"`
:::

## Mitigations & Best Practices

::: tip Good Pattern
- **Use Temporary Credentials**: Prefer IAM Roles and OIDC Federation (e.g., for GitHub Actions) to eliminate static keys.
- **Scope Resources & Conditions**: Restrict both `Action` and `Resource`, and add `Condition` constraints (such as IP allowlists or MFA requirements) where appropriate.
- **Separation of Duties**: Separate read-only access, write/deploy permissions, and security audit roles in production.
:::

## Development Checkpoints

- [ ] Is MFA enabled on the root account and is daily root usage prohibited?
- [ ] Does CI/CD authenticate via OIDC instead of static access keys?
- [ ] Are application IAM role permissions scoped to specific target resources?
