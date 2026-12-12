# Core Principles (CIA, Least Privilege, Defense in Depth)

## Overview (Why It Matters)

Establishing clear security principles before diving into specific vulnerabilities or cloud settings gives you a consistent decision framework for any new technology or architecture.

## 1. The CIA Triad

| Element | Meaning | Common Controls |
| :--- | :--- | :--- |
| **Confidentiality** | Only authorized parties can access the data | Encryption, AuthN/AuthZ, access control |
| **Integrity** | Data remains accurate and untampered | Digital signatures, hash verification, input validation, audit logs |
| **Availability** | Systems and data are accessible when needed | Redundancy, rate limiting, DDoS protection, backups |

## 2. Core Design & Operational Principles

- **Least Privilege**: Grant users and services only the minimum permissions required to perform their intended task.
- **Defense in Depth**: Never rely on a single control (like a WAF or frontend check alone); layer defenses across network, application, and database boundaries.
- **Fail-Safe Defaults**: Default to deny; explicitly allowlist what is permitted.
- **Zero Trust**: Never implicitly trust traffic just because it originates inside a corporate network or VPC—authenticate, authorize, and encrypt every request.

## Development Checkpoints

- [ ] Are new roles or service accounts free of overly broad `*` (wildcard) permissions?
- [ ] If a single control fails, is the blast radius contained by another layer?
