# Review Findings: Iteration 1

**Feature**: 001-stub-welcome-app
**Reviewer**: Spec-Kit Extended Flow QA Reviewer
**Date**: 2026-06-05
**Iteration**: 1

---

## Verdict

> **FAIL**

---

## Summary

The implementation is well-structured and satisfies most of the spec requirements. All 19 tests pass and the production build succeeds. However, there is a **critical functional bug** in the Returning User Experience (US2) that prevents the feature from working correctly across page refreshes.

---

## Findings

### Issue 1: Returning User Visit Tracking Never Persists (CRITICAL)

- **Severity**: Critical
- **Category**: Functional Bug
- **Location**: `src/App.tsx:33-35`, `src/utils/visitTracker.ts:21-27`
- **Spec Reference**: US2 (Returning User Experience), BC-002

**Problem**: The `markVisited()` function in `visitTracker.ts` is exported but **never called anywhere** in the codebase. The `handleAcknowledge` callback in `App.tsx` only updates React state (`setIsReturningUser(true)`) but does not persist the visit to `localStorage`. This means:

- The returning user experience works within a single session (while the page is open)
- On page refresh or navigation away and back, the user is always treated as a first-time visitor
- US2 acceptance scenario ("Given the user has visited the application before...") cannot be satisfied

**Suggested Fix**: In `App.tsx`, import `markVisited` from `visitTracker.ts` and call it inside `handleAcknowledge`:

```typescript
import { hasVisited, markVisited } from './utils/visitTracker';

const handleAcknowledge = () => {
  markVisited();
  setIsReturningUser(true);
};
```

---

### Issue 2: Returning User Detection Skipped on Content Load Error (MEDIUM)

- **Severity**: Medium
- **Category**: Logic Error
- **Location**: `src/App.tsx:20-31`
- **Spec Reference**: US2, FR-005

**Problem**: The `hasVisited()` check is only performed inside the `.then()` block of `loadWelcomeContent()`. If content loading fails, the `.catch()` block sets the fallback content but never checks whether the user is a returning user. As a result, returning users who encounter a content load error will see the first-time greeting instead of "Welcome back."

**Suggested Fix**: Move the `hasVisited()` check outside the promise chain so it runs regardless of content loading success or failure:

```typescript
useEffect(() => {
  setIsReturningUser(hasVisited());
  loadWelcomeContent()
    .then((loadedContent) => {
      setContent(loadedContent);
    })
    .catch((err) => {
      console.error('Failed to load welcome content:', err);
      setError(err);
      setContent(defaultFallback);
    });
}, []);
```

---

### Issue 3: Unused Exported Functions (LOW)

- **Severity**: Low
- **Category**: Code Hygiene
- **Location**: `src/utils/visitTracker.ts:13-18`

**Problem**: `getLastVisit()` is exported but never imported or used anywhere. While not a functional issue, it indicates incomplete implementation of the returning user state described in `data-model.md` (which mentions `lastVisit` timestamp management).

**Suggested Fix**: Either integrate `getLastVisit()` into the UI (e.g., display "Last visited: {date}" for returning users) or remove it if not needed for this iteration.

---

### Issue 4: Error Fallback Missing Returning User Context (LOW)

- **Severity**: Low
- **Category**: UX Consistency
- **Location**: `src/App.tsx:49-50`

**Problem**: When an error occurs during content loading, the fallback `<WelcomePage content={defaultFallback} />` is rendered without the `isReturningUser` prop. This means even returning users see the generic "Welcome!" greeting instead of "Welcome back!" during error states.

**Suggested Fix**: Pass `isReturningUser` to the error fallback render:

```tsx
<WelcomePage content={defaultFallback} isReturningUser={isReturningUser} />
```

---

## What Passes

The following areas are correctly implemented:

| Dimension | Status | Notes |
|-----------|--------|-------|
| FR-001: Welcome message display | PASS | Renders correctly |
| FR-002: Application description | PASS | Content JSON includes description |
| FR-003: First page on access | PASS | Route "/" is default |
| FR-004: Readable visual format | PASS | CSS provides responsive styling |
| FR-005: Error handling | PASS | ErrorBoundary + fallback content |
| BC-001: First visit display | PASS | Tested and working |
| BC-003: Error state | PASS | Fallback renders correctly |
| BC-004: Responsive rendering | PASS | Breakpoints at 320px–2560px |
| AC-001: Screen reader support | PASS | Semantic headings, ARIA labels |
| AC-002: Keyboard navigation | PASS | Button focusable, Enter/Space |
| PC-001: Load time <100ms | PASS | Test passes |
| PC-002: Bundle size <15KB | PASS | Test passes |
| All 19 tests | PASS | 4 test files, all green |
| Production build | PASS | `npm run build` succeeds |

---

## Required Actions for PASS

1. **Call `markVisited()` in `handleAcknowledge`** (Issue 1 - Critical)
2. **Move `hasVisited()` check outside the promise chain** (Issue 2 - Medium)

Issues 3 and 4 are low-severity and do not block a PASS verdict, but should be addressed for completeness.
