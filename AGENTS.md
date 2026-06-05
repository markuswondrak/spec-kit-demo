<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
at `specs/002-stub-welcome-app/plan.md`
<!-- SPECKIT END -->

## Global Constraints

- **No synchronous network calls**: Welcome page content loaded from local JSON only; no runtime network requests for core functionality
- **No financial data in logs**: Application must not expose financial data in console logs or error messages (privacy by design)
- **localStorage only for visit tracking**: No cookies, sessionStorage, or IndexedDB used for visit state; keys are `hasVisited` and `lastVisit`

## Quality Goals

1. **Performance**: Welcome page loads and is fully interactive within 2 seconds on standard broadband (SC-002)
2. **Accessibility**: All interactive elements meet 44px minimum touch target; ARIA labels on dynamic content
3. **Privacy**: No personal data collected; visit tracking is anonymous and user-clearable via browser settings

## Glossary

Domain terms: [specs/002-stub-welcome-app/data-model.md](specs/002-stub-welcome-app/data-model.md)

## Documentation Index

- **Layer 2 (Architecture)**: [docs/architecture/welcome-app.md](docs/architecture/welcome-app.md) — Module contracts, runtime flows, ADRs
- **Layer 2 (Debt)**: [docs/architecture/debt.md](docs/architecture/debt.md) — Known technical debt, patterns to avoid
- **Layer 3 (Strategy)**: Not yet created
- **Contracts**: [specs/002-stub-welcome-app/contracts/](specs/002-stub-welcome-app/contracts/) — Interface contracts per feature
