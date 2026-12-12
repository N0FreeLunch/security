# Threat Modeling Basics

## Overview (Why It Matters)

Identifying *where* a system can be attacked and *what* happens if a control fails during the design phase prevents costly architectural flaws before code is written.

## The Four Core Questions

1. **What are we building?** (Visualize boundaries with architecture and data-flow diagrams.)
2. **What can go wrong?** (Enumerate threats using frameworks like STRIDE.)
3. **What are we going to do about it?** (Decide whether to mitigate, eliminate, transfer, or accept each risk.)
4. **Did we do a good enough job?** (Review and validate after implementation and testing.)

## The STRIDE Model

| Category | Meaning | Mitigation Direction |
| :--- | :--- | :--- |
| **S**poofing | Impersonating another user or service | Authentication (MFA, OIDC, mTLS) |
| **T**ampering | Modifying data or traffic in transit/at rest | Integrity checks (signatures, HMAC, input validation) |
| **R**epudiation | Denying having performed an action | Tamper-resistant audit logging |
| **I**nformation Disclosure | Exposing data to unauthorized parties | Encryption, least privilege, data masking |
| **D**enial of Service | Exhausting resources to degrade availability | Rate limiting, timeouts, resource quotas |
| **E**levation of Privilege | Gaining higher privileges than authorized | Authorization checks, RBAC, least privilege |

## Development Checkpoints

- [ ] Have data flows and trust boundaries been diagrammed for new public APIs or auth changes?
- [ ] If PII or payment data is handled, are protection rules defined for storage, transit, and logging?
