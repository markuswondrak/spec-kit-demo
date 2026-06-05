# Tasks: Stub Welcome App

**Input**: Design documents from `/specs/001-stub-welcome-app/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/welcome-page-contract.md

**Tests**: Included per Constitution Principle III (Test-First Development)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure for React/Vite/TypeScript SPA

- [x] T001 Create project structure: `src/components/WelcomePage/`, `src/content/`, `tests/components/WelcomePage/`
- [x] T002 Initialize TypeScript 5.x project with `tsconfig.json` (strict mode, ES2020 target, JSX react)
- [x] T003 [P] Install and configure Vite with React plugin in `vite.config.ts`
- [x] T004 [P] Install and configure Vitest + React Testing Library in `vitest.config.ts`
- [x] T005 [P] Configure ESLint and Prettier for TypeScript/React in `.eslintrc.json` and `.prettierrc`
- [x] T006 Create base `src/App.tsx` with React root mount point and React Router setup (`/` as default route)
- [x] T007 [P] Create `index.html` with `#root` mount point per Vite convention
- [x] T008 [P] Add npm scripts: `dev`, `build`, `preview`, `test`, `test:watch`, `test:coverage` in `package.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T009 [P] Define TypeScript interfaces for `WelcomeContent`, `FeatureItem` in `src/types/welcome.ts` per data-model.md and contracts/welcome-page-contract.md
- [x] T010 [P] Create static welcome content JSON in `src/content/welcome.json` with title, subtitle, description, features, ctaText, ctaLink
- [x] T011 Implement content loader utility in `src/utils/loadWelcomeContent.ts` with JSON import, validation against VR-001 through VR-006, and error handling
- [x] T012 [P] Create error boundary component in `src/components/ErrorBoundary/ErrorBoundary.tsx` for graceful fallback per FR-005 and BC-003
- [x] T013 [P] Create base CSS variables and reset in `src/styles/global.css` (mobile-first breakpoints: 320px, 768px, 1024px, 1440px, 2560px)

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - View Welcome Page (Priority: P1) 🎯 MVP

**Goal**: First-time users see a welcome screen explaining the application's purpose

**Independent Test**: Open the application and verify the welcome message displays with a clear description of the application's purpose. All behavioral contracts (BC-001, BC-003, BC-004) and accessibility contracts (AC-001, AC-002) pass.

### Tests for User Story 1 (Test-First per Constitution Principle III) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T014 [P] [US1] Contract test for BC-001 (first visit display) in `tests/components/WelcomePage/WelcomePage.contract.test.tsx`
- [x] T015 [P] [US1] Contract test for BC-003 (error state fallback) in `tests/components/WelcomePage/WelcomePage.contract.test.tsx`
- [x] T016 [P] [US1] Contract test for BC-004 (responsive rendering) in `tests/components/WelcomePage/WelcomePage.contract.test.tsx`
- [x] T017 [P] [US1] Accessibility test for AC-001 (screen reader support) in `tests/components/WelcomePage/WelcomePage.a11y.test.tsx`
- [x] T018 [P] [US1] Accessibility test for AC-002 (keyboard navigation) in `tests/components/WelcomePage/WelcomePage.a11y.test.tsx`
- [x] T019 [US1] Integration test for first-time user journey in `tests/integration/welcome-page.test.tsx` per quickstart.md Scenario 1

### Implementation for User Story 1

- [x] T020 [P] [US1] Create `WelcomeContent` type definitions in `src/types/welcome.ts` (extends T009 with validation)
- [x] T021 [P] [US1] Create `WelcomePage.tsx` component in `src/components/WelcomePage/WelcomePage.tsx` implementing `WelcomePageProps` interface from contracts/welcome-page-contract.md
- [x] T022 [US1] Implement welcome content rendering (title, subtitle, description, features list) in `src/components/WelcomePage/WelcomePage.tsx` per BC-001
- [x] T023 [US1] Implement CTA button with `onCtaClick` handler in `src/components/WelcomePage/WelcomePage.tsx`
- [x] T024 [US1] Implement error fallback display in `src/components/WelcomePage/WelcomePage.tsx` per BC-003 and FR-005
- [x] T025 [US1] Create responsive CSS in `src/components/WelcomePage/WelcomePage.css` with mobile-first design per BC-004 and SC-004
- [x] T026 [US1] Add semantic HTML structure (h1, h2) and ARIA labels per AC-001 in `src/components/WelcomePage/WelcomePage.tsx`
- [x] T027 [US1] Wire `WelcomePage` as default route (`/`) in `src/App.tsx` using React Router
- [x] T028 [US1] Add content loading with `loadWelcomeContent` utility and error boundary in `src/App.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. Run `npm test` and validate per quickstart.md Scenarios 1, 3, 4, 5.

---

## Phase 4: User Story 2 - Returning User Experience (Priority: P2)

**Goal**: Returning users see the welcome page with their previous visit acknowledged

**Independent Test**: Visit the application multiple times and verify the welcome behavior acknowledges previous visits. Behavioral contract BC-002 passes.

### Tests for User Story 2 (Test-First per Constitution Principle III) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T029 [P] [US2] Contract test for BC-002 (returning user display) in `tests/components/WelcomePage/WelcomePage.contract.test.tsx`
- [x] T030 [US2] Integration test for returning user journey in `tests/integration/welcome-page.test.tsx` per quickstart.md Scenario 2

### Implementation for User Story 2

- [x] T031 [P] [US2] Create visit tracking utility in `src/utils/visitTracker.ts` with `hasVisited` and `lastVisit` localStorage management per data-model.md Returning User State
- [x] T032 [US2] Implement returning user detection logic in `src/App.tsx` using `visitTracker.ts`
- [x] T033 [US2] Update `WelcomePage.tsx` to display "Welcome back" message when `isReturningUser` is true per BC-002
- [x] T034 [US2] Implement `onAcknowledge` callback to set `hasVisited` flag and update `lastVisit` timestamp in `src/components/WelcomePage/WelcomePage.tsx`
- [x] T035 [US2] Add visual distinction between first-time and returning user experience in `src/components/WelcomePage/WelcomePage.css`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. Run `npm test` and validate per quickstart.md Scenario 2.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T036 [P] Performance optimization: inline critical CSS for welcome page per research.md "Inline Critical CSS" decision
- [x] T037 [P] Validate performance contracts PC-001 (render <100ms, CLS <0.1) and PC-002 (bundle <15KB gzipped) in `tests/performance/welcome.test.tsx`
- [x] T038 [P] Add offline functionality validation per quickstart.md Scenario 6 and Constitution Principle V
- [x] T039 Run full responsive validation across all breakpoints (320px to 2560px) per quickstart.md Scenario 3 and SC-004
- [x] T040 Run accessibility audit with screen reader and keyboard-only navigation per quickstart.md Scenario 5
- [x] T041 Run production build verification (`npm run build` + `npm run preview`) per quickstart.md Build Verification
- [x] T042 [P] Run test coverage report and ensure 90%+ coverage for WelcomePage component
- [x] T043 Update documentation with implementation notes in `specs/001-stub-welcome-app/` if design decisions changed

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can proceed sequentially in priority order (P1 → P2)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Depends on US1 component infrastructure (`WelcomePage.tsx`, `WelcomePage.css`)

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Types and models before components
- Core component before styling and accessibility
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T003, T004, T005, T007, T008)
- All Foundational tasks marked [P] can run in parallel (T009, T010, T012, T013)
- All tests for a user story marked [P] can run in parallel
- Types and component scaffolding within a story marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Contract test for BC-001 in tests/components/WelcomePage/WelcomePage.contract.test.tsx"
Task: "Contract test for BC-003 in tests/components/WelcomePage/WelcomePage.contract.test.tsx"
Task: "Contract test for BC-004 in tests/components/WelcomePage/WelcomePage.contract.test.tsx"
Task: "Accessibility test for AC-001 in tests/components/WelcomePage/WelcomePage.a11y.test.tsx"
Task: "Accessibility test for AC-002 in tests/components/WelcomePage/WelcomePage.a11y.test.tsx"

# Launch parallel implementation tasks:
Task: "Create WelcomeContent type definitions in src/types/welcome.ts"
Task: "Create WelcomePage.tsx component scaffold in src/components/WelcomePage/WelcomePage.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently using quickstart.md Scenarios 1, 3, 4, 5
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Polish phase → Full validation across all scenarios
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (tests + component + styling)
   - Developer B: User Story 2 (visit tracker + returning UX) - can start after US1 component scaffold exists
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Constitution Principle III (Test-First) applies to all user story implementations
