# Cloud Security Overview

In cloud environments, design starts from the **Shared Responsibility Model**, which separates what the cloud provider secures from what you are responsible for securing.

## Topics Covered

- [IAM & Access Control](/en/02-cloud/iam-and-access)
- Network & VPC Segmentation (coming soon)
- Storage & Database Encryption and Public Access Controls (coming soon)
- Container & Kubernetes Security (coming soon)
- IaC (Terraform / CDK) Security Scanning (coming soon)

## 3 Priorities in Cloud Architecture

1. **Identity Is the New Perimeter**: Beyond network boundaries, IAM role and policy design is critical.
2. **Private by Default**: Keep storage buckets, databases, and admin consoles private unless public access is explicitly required.
3. **Infrastructure as Code (IaC)**: Avoid manual console changes; enforce PR reviews and static analysis (e.g., tfsec, Checkov).
