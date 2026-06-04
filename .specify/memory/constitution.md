<!--
  Sync Impact Report
  ==================
  Version change: (none) → 1.0.0
  Modified principles: N/A (initial constitution)
  Added sections:
    - Core Principles (5 principles: Data Integrity & Precision,
      Privacy & Security by Design, Test-First Development,
      User-Centric Simplicity, Offline-First Reliability)
    - Security & Compliance
    - Development Workflow
    - Governance
  Removed sections: None
  Templates requiring updates:
    - .specify/templates/plan-template.md ✅ (no changes needed — Constitution Check section is generic)
    - .specify/templates/spec-template.md ✅ (no changes needed — requirements structure aligns)
    - .specify/templates/tasks-template.md ✅ (no changes needed — task structure aligns)
    - .specify/templates/checklist-template.md ✅ (no changes needed)
    - .specify/templates/constitution-template.md ✅ (template is source, no changes needed)
  Follow-up TODOs: None
-->

# FinControl Constitution

## Core Principles

### I. Data Integrity & Precision

All monetary values MUST be stored and calculated using fixed-point or
integer arithmetic — never IEEE 754 floating-point. Every financial
mutation (create, update, delete) MUST produce an immutable audit trail
entry with timestamp, actor, and previous state. Rounding rules MUST be
explicitly documented and consistently applied across the entire
application.

**Rationale**: In a finance application, even a one-cent discrepancy
erodes user trust and can have legal or tax implications. Floating-point
arithmetic introduces invisible errors that compound over time.

### II. Privacy & Security by Design

All personal financial data MUST be encrypted at rest (AES-256 or
equivalent) and in transit (TLS 1.2+). Authentication MUST be required
for every data-access operation. Personal financial information MUST
never appear in logs, error messages, or analytics in plaintext. The
application MUST collect only the minimum data necessary for each
feature (data minimization).

**Rationale**: Financial data is among the most sensitive categories of
personal information. A breach exposes users to fraud, identity theft,
and significant emotional harm. Privacy cannot be retrofitted.

### III. Test-First Development (NON-NEGOTIABLE)

Test-Driven Development is mandatory for all financial logic and
calculations. The Red-Green-Refactor cycle MUST be strictly enforced:
write tests → user approves → tests fail → then implement. Every
monetary operation MUST have corresponding unit tests covering edge
cases (zero amounts, negative values, currency boundaries, rounding).
Integration tests MUST verify end-to-end financial workflows.

**Rationale**: Financial correctness is non-negotiable. Tests serve as
executable specifications for monetary operations and guard against
regression in calculations that directly affect users' money.

### IV. User-Centric Simplicity

Every feature MUST be understandable by a non-technical user without
training. The YAGNI principle applies: build only what is needed now.
Complex financial jargon MUST be translated to plain, everyday
language. The default user interface MUST present the simplest path to
complete a task; advanced options MUST be opt-in, not opt-out.

**Rationale**: The target audience is everyday people managing personal
finances, not financial professionals. Complexity is the enemy of
adoption and correct usage.

### V. Offline-First Reliability

Core expense tracking and savings features MUST function without network
connectivity. Data MUST sync automatically and reliably when
connectivity is restored. Conflict resolution MUST favor data
preservation over deletion — no user financial record MUST ever be
silently dropped. The application MUST clearly indicate sync status to
the user.

**Rationale**: People need to log expenses in real-world situations
(stores, public transit, travel) where connectivity is unreliable. Data
loss in a finance app can mean lost receipts, incorrect budgets, and
eroded trust.

## Security & Compliance

- **Encryption**: AES-256 at rest, TLS 1.2+ in transit for all
  financial data.
- **Authentication**: Multi-factor authentication SHOULD be supported;
  single-factor MUST use secure password hashing (bcrypt/argon2).
- **Data Retention**: Users MUST be able to export all their data;
  deletion requests MUST be honored within 30 days.
- **Access Control**: Each user MUST access only their own financial
  data; no cross-tenant data leakage is acceptable.
- **Audit Logging**: All data mutations MUST be logged with timestamp,
  user ID, and action type. Logs MUST be append-only and retained for
  a minimum of 90 days.
- **Third-Party Libraries**: Any dependency handling financial data
  MUST be audited for security vulnerabilities before inclusion.

## Development Workflow

- **Code Review**: All changes MUST be reviewed by at least one other
developer before merge. Financial logic changes require a second
reviewer with domain expertise.
- **Testing Gates**: No PR MAY be merged with failing tests. Code
coverage for financial calculation modules MUST not fall below 90%.
- **Constitution Check**: Every feature specification and
implementation plan MUST include a Constitution Check section
verifying compliance with all five core principles.
- **Deployment**: Production deployments MUST be preceded by staging
validation. Rollback procedures MUST be documented and tested.
- **Documentation**: All APIs, data models, and financial calculation
rules MUST be documented before implementation begins.

## Governance

This Constitution is the supreme governing document for the FinControl
project. It supersedes all other practices, conventions, and
preferences.

- **Amendments**: Any change to core principles MUST be documented with
rationale, approved by the project lead, and include a migration plan
for existing code that violates the new principle.
- **Versioning**: Constitution versions follow Semantic Versioning.
MAJOR for backward-incompatible principle changes, MINOR for new
principles or materially expanded guidance, PATCH for clarifications
and wording fixes.
- **Compliance Review**: All PRs and reviews MUST verify compliance
with this Constitution. Complexity beyond what is described here
MUST be justified in the Complexity Tracking section of the
implementation plan.
- **Guidance File**: Runtime development guidance is maintained in
AGENTS.md and the `.specify/` directory structure.

**Version**: 1.0.0 | **Ratified**: 2026-06-04 | **Last Amended**: 2026-06-04
