---
layout: home

hero:
  name: "Security Handbook"
  text: "Topic-Based Security\nKnowledge Base"
  tagline: "Practical security perspectives across Cloud, Application, Database, Infrastructure, CI/CD, and SDLC"
  actions:
    - theme: brand
      text: Start with Fundamentals
      link: /en/01-fundamentals/principles
    - theme: alt
      text: PR Review Checklist
      link: /en/08-checklists/pr-review

features:
  - title: 01. Security Fundamentals
    details: Core principles including CIA triad, Least Privilege, Defense in Depth, and Zero Trust.
    link: /en/01-fundamentals/principles
  - title: 02. Cloud
    details: Design guidelines for IAM, networking, storage, and IaC security in cloud environments.
    link: /en/02-cloud/overview
  - title: 03. Application
    details: Implementation-level defenses for AuthN/AuthZ (OAuth2, OIDC, JWT), input validation, APIs, and frontend.
    link: /en/03-application/overview
  - title: 04. Database
    details: Least-privilege DB access, encryption at rest and in transit, data masking, and query safety.
    link: /en/04-database/overview
  - title: 05. Container & Infra
    details: Minimal container images, non-root execution, Kubernetes RBAC, and NetworkPolicy.
    link: /en/05-container-and-infra/overview
  - title: 06. CI/CD & Supply Chain
    details: Secrets management, SAST/DAST, dependency scanning, and secure GitHub Actions workflows.
    link: /en/06-cicd-and-supply-chain/overview
  - title: 07. Development Perspectives
    details: Threat modeling, secure code review, logging, and monitoring across the SDLC.
    link: /en/07-development-perspectives/overview
  - title: 08. Checklists
    details: Actionable checklists for PR reviews, database design, and pre-release verification.
    link: /en/08-checklists/pr-review
---
