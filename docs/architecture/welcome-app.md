# Architecture: Stub Welcome App

**Feature**: 002-stub-welcome-app
**Last Updated**: 2026-06-05
**Status**: Implemented

## Module Boundaries

```mermaid
graph TD
    A[main.tsx] --> B[App.tsx]
    B --> C[WelcomePage.tsx]
    B --> D[ErrorBoundary.tsx]
    B --> E[loadWelcomeContent.ts]
    B --> F[visitTracker.ts]
    B --> G[auth.ts]
    E --> H[welcome.json]
    C --> I[welcome.ts types]
```

## Interface Contracts

### WelcomePage Component

**Guarantees:**
- Renders welcome page with greeting, title, subtitle, description, features, and CTA
- Adapts greeting based on `isReturningUser` prop ("Welcome" vs "Welcome back")
- Adapts CTA button text based on `isAuthenticated` prop
- Displays error state if content fails validation
- Uses BEM-style CSS class naming convention

**Caller must never assume:**
- That `onAcknowledge` or `onCtaClick` callbacks are defined (both optional)
- That `features` array is present (optional, conditionally rendered)
- That `ctaText`/`ctaLink` are present (optional, conditionally rendered)
- That navigation uses React Router (currently uses `window.location.href` — see ADR-001)

**Props Contract:**

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| content | WelcomeContent | Yes | — | Welcome page content object |
| isReturningUser | boolean | No | false | Whether user has visited before |
| isAuthenticated | boolean | No | false | Whether user is authenticated |
| onAcknowledge | () => void | No | — | Called when CTA is clicked |
| onCtaClick | () => void | No | — | Called when CTA is clicked |

### loadWelcomeContent Utility

**Guarantees:**
- Returns validated `WelcomeContent` object
- Throws `Error` if content is invalid or missing
- Uses dynamic import for `welcome.json`

**Caller must never assume:**
- That content loading is synchronous (returns `Promise<WelcomeContent>`)
- That missing fields will have defaults (throws instead)

### visitTracker Utility

**Guarantees:**
- Stores visit state in localStorage with keys `hasVisited` and `lastVisit`
- Returns `VisitState` with `hasVisited` (boolean) and `lastVisit` (string | null)
- Gracefully handles localStorage unavailability (returns false/null)

**Caller must never assume:**
- That `markVisited()` has different behavior than `recordVisit()` (it is an alias — see AI Debt L-001)

### auth Utility

**Guarantees:**
- Returns boolean indicating authentication state
- Currently always returns `false` (stub implementation)

**Caller must never assume:**
- That auth state is dynamic (hardcoded stub until auth infrastructure is available)

## Runtime Flows

### Welcome Page Load Sequence

```mermaid
sequenceDiagram
    participant User
    participant App
    participant LoadContent
    participant VisitTracker
    participant Auth
    participant WelcomePage

    User->>App: Navigate to /
    App->>LoadContent: loadWelcomeContent()
    LoadContent->>LoadContent: Dynamic import welcome.json
    LoadContent->>LoadContent: validateWelcomeContent()
    LoadContent-->>App: WelcomeContent or Error
    App->>VisitTracker: getVisitState()
    VisitTracker-->>App: {hasVisited, lastVisit}
    App->>VisitTracker: recordVisit()
    App->>Auth: isAuthenticated()
    Auth-->>App: boolean
    App->>WelcomePage: Render with props
    WelcomePage-->>User: Display welcome page
```

### CTA Click Flow

```mermaid
sequenceDiagram
    participant User
    participant WelcomePage
    participant App
    participant Auth

    User->>WelcomePage: Click CTA button
    WelcomePage->>App: onAcknowledge()
    WelcomePage->>App: onCtaClick()
    App->>Auth: isAuthenticated()
    Auth-->>App: boolean
    alt Authenticated
        App->>App: window.location.href = '/dashboard'
    else Not Authenticated
        App->>App: window.location.href = '/register'
    end
```

## Deployment Topology

- **Platform**: Web browser (SPA)
- **Build Tool**: Vite 6.0.3
- **Runtime**: Client-side only, no backend required for stub
- **Storage**: localStorage for visit tracking
- **Content**: Static JSON file bundled at build time
- **Bundle Size**: 166.48 KB JS + 4.31 KB CSS (gzipped: 54.30 KB + 1.20 KB)

## Crosscutting Patterns

### Error Handling Pattern

All modules use try/catch with graceful degradation:
- `loadWelcomeContent.ts`: Throws on validation failure, caught by App with default fallback
- `visitTracker.ts`: Catches localStorage errors, returns safe defaults
- `ErrorBoundary.tsx`: Catches React render errors, displays fallback UI

### CSS Architecture

- Global CSS variables defined in `src/styles/global.css`
- Component-specific CSS uses BEM naming convention
- Responsive breakpoints: 320px, 768px, 1024px, 1440px, 2560px
- Touch target minimum: 44px (accessibility requirement)

## Architecture Decision Records

### ADR-001: CTA Navigation Uses window.location.href

**Status**: Implemented (known technical debt)
**Date**: 2026-06-05
**Context**: CTA button navigation in stub implementation
**Decision**: Use `window.location.href` for navigation instead of React Router `useNavigate` hook
**Rationale**: Stub implementation prioritized speed; auth infrastructure not yet available
**Consequences**: Full page reload instead of SPA navigation; should be addressed before production
**See**: Review finding M-001

### ADR-002: Auth Module is Hardcoded Stub

**Status**: Implemented (intentional)
**Date**: 2026-06-05
**Context**: Authentication state detection for welcome page
**Decision**: Implement `isAuthenticated()` as hardcoded stub returning `false`
**Rationale**: Auth infrastructure not in scope for stub; interface contract established for future integration
**Consequences**: Welcome page always shows "Get Started" CTA until auth system is integrated
**See**: `src/utils/auth.ts`, research.md Decision 4

### ADR-003: Content Loaded via Dynamic Import

**Status**: Implemented
**Date**: 2026-06-05
**Context**: Welcome page content loading strategy
**Decision**: Use dynamic `import()` for `welcome.json` instead of static import or fetch
**Rationale**: Enables build-time bundling with code splitting; validates content at load time
**Consequences**: Content changes require rebuild; validation ensures type safety
