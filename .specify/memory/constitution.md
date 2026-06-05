# FinControl Constitution

A simple, user-centric financial management wbe application.

## Core Principles

### I. Data Integrity & Precision

All monetary values MUST use fixed-point or integer arithmetic — never IEEE 754 floating-point. Every financial mutation MUST produce an immutable audit trail entry with timestamp, actor, and previous state. Rounding rules MUST be documented and consistently applied.

### II. Privacy & Security by Design

All personal financial data MUST be encrypted at rest (AES-256) and in transit (TLS 1.2+). Authentication MUST be required for every data-access operation. Financial data MUST never appear in logs, error messages, or analytics in plaintext. Apply data minimization.

### III. Test-First Development (NON-NEGOTIABLE)

TDD is mandatory for all financial logic. Write tests → user approves → tests fail → implement. Every monetary operation MUST have unit tests covering edge cases (zero, negatives, currency boundaries, rounding). Integration tests MUST verify end-to-end financial workflows.

### IV. User-Centric Simplicity

Every feature MUST be understandable by a non-technical user. Apply YAGNI: build only what is needed. Translate financial jargon to plain language. Advanced options MUST be opt-in.

### V. Offline-First Reliability

Core expense tracking and savings features MUST function offline. Data MUST sync automatically when connectivity is restored. Conflict resolution MUST favor data preservation. Sync status MUST be clearly indicated to the user.

## Security & Compliance

- **Encryption**: AES-256 at rest, TLS 1.2+ in transit
- **Authentication**: MFA SHOULD be supported; single-factor MUST use bcrypt/argon2
- **Data Retention**: Users MUST be able to export all data; deletion within 30 days
- **Access Control**: Each user MUST access only their own data
- **Audit Logging**: All mutations logged with timestamp, user ID, action type; append-only, 90-day minimum retention
- **Dependencies**: Any library handling financial data MUST be audited before inclusion

## Development Workflow

- **Code Review**: All changes require review; financial logic changes require domain-expert reviewer
- **Testing Gates**: No PR with failing tests; financial modules MUST maintain 90%+ coverage
- **Constitution Check**: Every spec and plan MUST verify compliance with all five principles
- **Deployment**: Staging validation required; rollback procedures documented and tested
- **Documentation**: APIs, data models, and calculation rules documented before implementation

## Governance

This Constitution is the supreme governing document for the FinControl web application.

- **Amendments**: Principle changes require rationale, project lead approval, and migration plan
- **Versioning**: Semantic Versioning — MAJOR for breaking changes, MINOR for new principles, PATCH for clarifications
- **Compliance**: All PRs MUST verify constitution compliance
- **Guidance**: Runtime development guidance in AGENTS.md and `.specify/` directory

**Version**: 1.0.0 | **Ratified**: 2026-06-04 | **Last Amended**: 2026-06-04
