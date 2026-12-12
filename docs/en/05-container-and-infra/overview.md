# Container & Infra Security Overview

Security perspectives for runtime infrastructure including Docker containers, Kubernetes, and host operating systems.

## Topics Covered

- Minimal Container Images & Vulnerability Scanning (coming soon)
- Non-Root Execution & Dropping Linux Capabilities (coming soon)
- Kubernetes RBAC, NetworkPolicy & Pod Security Standards (coming soon)

## Core Container Design Principles

1. **Keep Images Minimal**: Use minimal base images (such as Distroless or Alpine) to exclude unnecessary shells and packages.
2. **Never Run as Root**: Specify a non-privileged `USER` to run container processes.
3. **Read-Only Root Filesystem**: Set `readOnlyRootFilesystem: true` wherever possible to prevent runtime tampering.
