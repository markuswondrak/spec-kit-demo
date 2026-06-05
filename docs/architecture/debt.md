# AI Debt Register

**Feature**: 002-stub-welcome-app
**Last Updated**: 2026-06-05

## Known Technical Debt

| ID | Severity | Location | Description | Impact | Remediation |
|----|----------|----------|-------------|--------|-------------|
| L-001 | Low | `src/utils/visitTracker.ts:42-44` | `markVisited()` is redundant alias for `recordVisit()` with no additional behavior | Adds confusion, increases surface area | Remove `markVisited()` or document rationale for both names |
| L-002 | Low | `src/content/welcome.json:23` | `ctaLink` set to `/dashboard` but `App.tsx` overrides to `/register` for unauthenticated users | JSON value effectively ignored, misleading | Set `ctaLink` to `/register` in JSON or document override behavior |
| M-001 | Medium | `src/App.tsx:43-46` | CTA navigation uses `window.location.href` causing full page reload instead of React Router `useNavigate` hook | Degrades SPA UX, causes unnecessary reload | Replace with `useNavigate()` hook before production |

## Patterns to Not Replicate

| Pattern | Why Not | Preferred Alternative |
|---------|---------|----------------------|
| `window.location.href` for SPA navigation | Causes full page reload, breaks SPA model | Use React Router `useNavigate` hook |
| Redundant function aliases without documentation | Increases cognitive load, confuses consumers | Single function or documented alias with rationale |
| Hardcoded values that override config | Makes config file misleading | Align config with actual behavior or document override |

## Resolved Debt

| ID | Resolution | Date |
|----|------------|------|
| — | — | — |
