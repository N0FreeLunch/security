# Database Security Overview

Databases (RDB, NoSQL, caches) are the final line of defense where sensitive data is concentrated. Protect them across four pillars: network isolation, access control, encryption, and auditing.

## Topics Covered

- [Access Control, Least Privilege & Encryption](/en/04-database/access-and-encryption)
- SQL Injection & Safe Query Design (coming soon)
- Backups, Data Masking & Non-Prod Data Governance (coming soon)
- Audit Logging & Anomaly Detection (coming soon)

## Core Database Design Priorities

1. **Private Placement**: Never expose database ports (5432, 3306, etc.) directly to the public internet.
2. **Least-Privilege DB Accounts**: Do not grant DDL (`DROP`, `ALTER`) or admin privileges to the application runtime user; separate it from the migration user.
3. **Encryption in Transit & at Rest**: Enforce TLS connections and enable storage encryption (TDE / KMS).
