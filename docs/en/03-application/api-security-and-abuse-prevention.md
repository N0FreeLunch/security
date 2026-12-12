# API Security & Abuse Prevention (Assuming Client Compromise)

## Overview (Why It Matters)

Even if your own servers and cloud infrastructure are hardened, **customer systems or developer machines calling your API can still be compromised** through malware, credential leaks, or accidental public commits.

When you choose simple Access Key (API Key) authentication to keep onboarding friction low, combine **blast-radius reduction (data masking, opaque identifiers, dual/multiple keys)** with **anomaly detection and staged blocking**.

::: info Shared Responsibility as an API Provider
Providing **comprehensive customer-facing security controls (multiple keys, IP allowlists, scoped permissions, masking, anomaly alerts)** and documenting safe defaults not only protects customers—it also clarifies responsibility and shields the platform from liability if a customer leaves those controls disabled.
:::

## 1. Response Data Minimization & Masking

If a customer's system is breached and an attacker abuses their API key, returning masked or minimal data prevents raw sensitive information from leaking.

::: danger Bad Pattern
- Returning raw emails, phone numbers, addresses, or tokens when the client only needs masked display values
- Masking the main JSON API while leaking raw PII via CSV exports, webhooks, error messages, or logs
- Accepting masked strings (e.g., `****-5678`) back in `PUT`/`PATCH` requests and overwriting the real database value
:::

::: tip Good Pattern
- **Mask by Default**: Mask PII and sensitive fields at the API layer (e.g., `****-1234`, `a***@example.com`) unless raw access is strictly required.
- **Separate Sensitive Endpoints**: Gate unmasked data behind dedicated endpoints and explicit permission scopes.
- **Protect Against Mask Overwrites**: Ignore masked placeholder patterns on update endpoints or require partial updates with only changed fields.
:::

## 2. Non-Enumerable Opaque Identifiers

Even if a valid API key is stolen, **making target identifiers impossible to guess or enumerate** raises the bar against automated scraping of all records.

::: danger Bad Pattern
- Using sequential integer IDs (`/users/1001`, `/users/1002`) or guessable values (email, username) as lookup keys
:::

::: tip Good Pattern
- **Use Opaque Public Identifiers**: Issue random UUIDv4, ULID, or dedicated opaque tokens for API lookups instead of exposing internal sequential primary keys.
- **Avoid Existence Leakage**: Keep error responses uniform across "not found" and "unauthorized" cases so attackers cannot enumerate valid IDs.
:::

## 3. Dual / Multiple API Keys & Instant Revocation

If a platform only allows one API key per customer, revoking a compromised key immediately breaks their production integration—delaying incident response.

- **Provide Spare Keys (Dual / Multi-Key)**: Allow at least two active keys per account (Primary / Secondary, or multiple labeled keys).
- **Zero-Downtime Rotation & Instant Revocation**:
  1. Customer switches traffic to the spare key.
  2. The compromised key is revoked immediately without service downtime.
- **Cache Invalidation on Revoke**: If key validation is cached in an API Gateway or Redis, **explicitly invalidate the cache on revocation** so revoked keys do not remain valid until TTL expiration.
- **Hash at Rest & Key Prefixes**: Store only a cryptographic hash (SHA-256 / HMAC-SHA256) in the database, and attach a unique prefix (e.g., `svc_live_...`) so secret scanners like GitHub Secret Scanning can detect accidental leaks.

::: tip Why Hash API Keys Instead of Storing Plaintext?
Direct DB tampering (such as SQLi writes) often breaks application-layer integrity and surfaces as errors, whereas **silent read leaks (SQLi `SELECT`, exposed backups) often go unnoticed**. If plaintext API keys leak alongside read access, an attacker can call official API endpoints **with full business-logic integrity and zero errors**, blending in as a legitimate client. Because API keys are high-entropy random values checked on every request, store a fast deterministic hash (`SHA-256` or `HMAC-SHA256` with a server pepper) for O(1) lookup—alongside a short `key_prefix` for safe UI/alert identification.
:::

## 4. Balancing Usability (Access Keys) with Staged Abuse Detection

Keep Access Key integration simple while layering automated controls to catch and stop misuse without breaking legitimate traffic:

| Control Layer | Mechanism |
| :--- | :--- |
| **Per-Key Scoping** | Restrict each key to least-privilege scopes (e.g., read-only, specific resources) |
| **IP Allowlisting** | Offer optional per-key IP/CIDR restrictions for server-to-server integrations |
| **Rate Limiting** | Enforce per-key request quotas and burst limits |
| **Staged Anomaly Detection** | Avoid false-positive outages during batch jobs or traffic spikes by escalating in stages: **1. Alert → 2. Throttle (429) → 3. Block writes → 4. Suspend key** |

::: tip What to Include in Customer Abuse Notifications
When throttling or suspending a key, notify the customer with the **key prefix/label (never the full key), detection timestamp, source IP/country, and targeted endpoints** so they can quickly locate the breach and rotate to a spare key.
:::

## Development Checkpoints

- [ ] Are API responses, CSV exports, webhooks, and logs free of unnecessary raw PII, and are update endpoints safe from mask overwrites?
- [ ] Do resource lookups use random opaque identifiers instead of sequential or guessable IDs?
- [ ] Can customers issue spare/secondary API keys for zero-downtime rotation and instant revocation (with cache invalidation)?
- [ ] Are per-key scopes, IP allowlisting, staged anomaly detection, and customer notifications implemented?
- [ ] Are audit logs recorded showing whether each customer enabled these security controls?
