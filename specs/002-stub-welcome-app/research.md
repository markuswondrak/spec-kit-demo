# Research: Stub Welcome App

## Decisions

### Decision 1: Reuse Existing React+TypeScript+Vite Stack
- **Decision**: Continue using React 18.3.1, TypeScript 5.6.2, Vite 6.0.3
- **Rationale**: Project already has this stack configured with working component structure, build pipeline, and test infrastructure. No justification for introducing new dependencies.
- **Alternatives considered**: 
  - Static HTML/CSS/JS: Rejected because project already uses React and needs component architecture for future features
  - Next.js/Remix: Rejected as overkill for a stub welcome page; adds unnecessary complexity and build tooling changes

### Decision 2: Content Management via JSON File
- **Decision**: Store welcome page content in `src/content/welcome.json`
- **Rationale**: Simple, type-safe, and editable without code changes. Works with existing `loadWelcomeContent()` utility. No backend required for stub.
- **Alternatives considered**:
  - Hardcoded strings in component: Rejected because content should be configurable without touching component logic
  - CMS/headless CMS: Rejected as overkill for stub; adds external dependency and network requirement
  - Environment variables: Rejected because content is not environment-specific

### Decision 3: Visit Tracking via localStorage
- **Decision**: Use `localStorage` to track returning users
- **Rationale**: Already implemented in `visitTracker.ts`. Simple, works offline, no privacy concerns (anonymous key, no personal data).
- **Alternatives considered**:
  - Cookies: Rejected because localStorage is simpler and doesn't require server-side handling
  - Server-side session: Rejected because stub has no backend; adds unnecessary infrastructure
  - No tracking: Rejected because spec requires different behavior for returning users (FR-005, User Story 1)

### Decision 4: No Authentication Implementation in Stub
- **Decision**: Detect auth state but do not implement authentication in stub
- **Rationale**: Spec requires adapting navigation based on auth state (FR-005), but stub should not implement full auth system. Auth infrastructure is noted as "available" in spec assumptions.
- **Alternatives considered**:
  - Mock auth service: Rejected because it adds complexity without real value for stub
  - Skip auth detection: Rejected because it violates FR-005

### Decision 5: Responsive Design with CSS
- **Decision**: Use CSS media queries and flexible layouts in `WelcomePage.css`
- **Rationale**: No CSS framework in project; adding one for a single page is unnecessary. CSS media queries are sufficient for responsive design.
- **Alternatives considered**:
  - Tailwind CSS: Rejected because it would require adding a new dependency and build configuration
  - CSS-in-JS (styled-components): Rejected as unnecessary complexity; project uses plain CSS
  - No responsive design: Rejected because spec requires mobile support (FR-006, edge cases)

### Decision 6: Testing Strategy
- **Decision**: Use existing Vitest + Testing Library setup
- **Rationale**: Project already has test infrastructure configured. TDD required by constitution (Principle III).
- **Alternatives considered**: None - existing setup is appropriate

## Resolved Unknowns

All technical decisions resolved by reusing existing project infrastructure. No new dependencies, services, or infrastructure required.
