# PR Review Checklist

A general-purpose security checklist for authoring and reviewing pull requests.

## Authentication & Authorization
- [ ] Do new or modified endpoints enforce authentication?
- [ ] When accepting a resource ID, does the server verify the user owns or is authorized for that resource (IDOR / BOLA)?
- [ ] Are admin-only endpoints protected by explicit role checks?

## Input Validation & Output Encoding
- [ ] Do all SQL queries use parameterized placeholders?
- [ ] Is user input properly escaped or sanitized before rendering into HTML / DOM?
- [ ] Do server-side outbound URL fetches block internal IPs and cloud metadata endpoints (SSRF)?

## Secrets & Logging
- [ ] Are code and config files free of hardcoded API keys, passwords, or tokens?
- [ ] Are logs free of plaintext passwords, tokens, and PII?
- [ ] Are error responses free of stack traces and internal system details?

## Dependencies & Configuration
- [ ] Are newly added libraries free of known critical vulnerabilities?
- [ ] Are CORS and Cookie attributes (`HttpOnly`, `Secure`, `SameSite`) appropriately restrictive?
