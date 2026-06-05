# Tasks: Stub Welcome App

**Input**: Design documents from `/specs/002-stub-welcome-app/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/welcome-content.md

**Tests**: REQUIRED per FinControl Constitution Principle III (Test-First Development). TDD mandatory for all logic.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- Source code under `src/`, tests under `tests/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify and prepare existing project infrastructure

- [X] T001 Verify existing React+TypeScript+Vite project structure and dependencies (package.json, tsconfig.json, vite.config.ts)
- [X] T002 [P] Verify Vitest + Testing Library test infrastructure is configured and functional
- [X] T003 [P] Create directory structure per plan.md: `src/components/WelcomePage/`, `src/components/ErrorBoundary/`, `src/content/`, `src/types/`, `src/utils/`, `src/styles/`, `tests/components/`, `tests/utils/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core types, content contract, and utilities that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 [P] Create TypeScript interfaces for WelcomeContent, FeatureItem, and VisitState in `src/types/welcome.ts` per data-model.md and contracts/welcome-content.md
- [X] T005 [P] Create welcome page content JSON file in `src/content/welcome.json` per contract schema with example content from contracts/welcome-content.md
- [X] T006 Implement `validateWelcomeContent()` function in `src/utils/loadWelcomeContent.ts` with validation rules: required fields non-empty, length limits (title: 100, subtitle: 200, description: 1000), ctaText requires ctaLink, valid object type
- [X] T007 Implement `loadWelcomeContent()` function in `src/utils/loadWelcomeContent.ts` to load and validate content from `src/content/welcome.json` with error handling and fallback
- [X] T008 Implement `recordVisit()` and `getVisitState()` functions in `src/utils/visitTracker.ts` using localStorage keys `hasVisited` and `lastVisit` per VisitState data model
- [X] T009 Create global styles in `src/styles/global.css` with base typography, reset, and responsive breakpoints

**Checkpoint**: Foundation ready - types, content, utilities, and styles in place. User story implementation can now begin.

---

## Phase 3: User Story 1 - View Welcome Page (Priority: P1) 🎯 MVP

**Goal**: Display a welcome page with headline, description, feature highlights, and call-to-action button when users access the application

**Independent Test**: Navigate to application URL and verify welcome page displays with all required content elements and functional CTA button. Greeting shows "Welcome!" for first-time users, "Welcome back!" for returning users.

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T010 [P] [US1] Contract test for welcome content validation in `tests/utils/loadWelcomeContent.test.ts` - verify validateWelcomeContent() rejects invalid content (empty title, missing ctaLink when ctaText present, length violations)
- [X] T011 [P] [US1] Unit tests for visit tracking in `tests/utils/visitTracker.test.ts` - verify recordVisit() sets localStorage correctly, getVisitState() returns correct hasVisited and lastVisit values
- [X] T012 [US1] Component tests for WelcomePage in `tests/components/WelcomePage.test.tsx` - verify renders title, subtitle, description, features list, CTA button when content provided; shows fallback on content load error

### Implementation for User Story 1

- [X] T013 [US1] Create ErrorBoundary component in `src/components/ErrorBoundary/ErrorBoundary.tsx` with fallback UI for content load errors
- [X] T014 [US1] Create WelcomePage component in `src/components/WelcomePage/WelcomePage.tsx` that accepts props: title, subtitle, description, features, ctaText, ctaLink, isReturningUser; renders greeting ("Welcome!" vs "Welcome back!"), content sections, and CTA button
- [X] T015 [US1] Create WelcomePage styles in `src/components/WelcomePage/WelcomePage.css` with responsive layout using CSS media queries for desktop, tablet, and mobile per plan.md
- [X] T016 [US1] Update App.tsx to integrate WelcomePage with content loading (loadWelcomeContent), visit tracking (visitTracker), and ErrorBoundary; route root URL `/` to WelcomePage
- [X] T017 [US1] Update main.tsx to wrap App with BrowserRouter and render to DOM

**Checkpoint**: At this point, User Story 1 should be fully functional - users can open the application and see the welcome page with all content, visit tracking, and CTA button.

---

## Phase 4: User Story 2 - Understand Application Purpose (Priority: P2)

**Goal**: Ensure welcome page content clearly communicates FinControl's purpose, key features, and value proposition in plain language

**Independent Test**: Present welcome page content to non-technical users and verify they can accurately describe the application's purpose and identify at least three key features.

### Tests for User Story 2 ⚠️

- [X] T018 [P] [US2] Content validation tests in `tests/utils/loadWelcomeContent.test.ts` - verify content meets FR-008 plain language requirements (no unexplained financial jargon), features have clear descriptions
- [X] T019 [P] [US2] Component rendering tests in `tests/components/WelcomePage.test.tsx` - verify features section renders with icon, title, and description for each FeatureItem; content is scannable and well-structured

### Implementation for User Story 2

- [X] T020 [US2] Update `src/content/welcome.json` with final content: clear headline, plain-language description of FinControl's purpose, at least 3 feature items with icons/titles/descriptions in non-technical language per FR-008
- [X] T021 [US2] Enhance WelcomePage component in `src/components/WelcomePage/WelcomePage.tsx` to improve feature section layout for scannability (card layout or list with icons)
- [X] T022 [US2] Update WelcomePage styles in `src/components/WelcomePage/WelcomePage.css` to ensure feature section is visually distinct and easy to scan

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently - welcome page displays clear, scannable content explaining FinControl's purpose.

---

## Phase 5: User Story 3 - Navigate from Welcome to Application (Priority: P3)

**Goal**: Enable users to navigate from welcome page to appropriate destination (registration, login, or dashboard) based on authentication state

**Independent Test**: Click CTA button and verify it leads to correct destination based on user's authentication state (not logged in → registration/login; logged in → dashboard).

### Tests for User Story 3 ⚠️

- [X] T023 [P] [US3] Integration tests in `tests/App.test.tsx` - verify CTA button navigation based on mock auth state; unauthenticated users directed to `/register` or `/login`, authenticated users see dashboard option
- [X] T024 [P] [US3] Component tests in `tests/components/WelcomePage.test.tsx` - verify CTA button text and link adapt based on isReturningUser and isAuthenticated props

### Implementation for User Story 3

- [X] T025 [US3] Add auth state detection placeholder in `src/utils/auth.ts` with `isAuthenticated()` function (stub returning false, documented for future auth infrastructure integration per research.md Decision 4)
- [X] T026 [US3] Update WelcomePage component in `src/components/WelcomePage/WelcomePage.tsx` to accept `isAuthenticated` prop and adapt CTA button text/link accordingly (not authenticated → "Get Started" linking to `/register`; authenticated → "Go to Dashboard" linking to `/dashboard`)
- [X] T027 [US3] Update App.tsx to integrate auth state detection and pass `isAuthenticated` prop to WelcomePage; add placeholder routes for `/register`, `/login`, `/dashboard`

**Checkpoint**: All user stories should now be independently functional - welcome page adapts navigation based on auth state.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T028 [P] Verify responsive design across desktop, tablet, and mobile breakpoints in `src/components/WelcomePage/WelcomePage.css` per FR-006 and edge cases
- [X] T029 [P] Performance optimization: verify welcome page loads within 2 seconds per SC-002; optimize CSS and component rendering if needed
- [X] T030 [P] Cross-browser testing: verify rendering on Chrome, Firefox, Safari, Edge (latest 3 versions) per SC-004
- [X] T031 Run full test suite with `npm test` and verify all tests pass
- [X] T032 Run test coverage with `npm run test:coverage` and verify coverage meets project thresholds (90%+ per constitution)
- [X] T033 Build for production with `npm run build` and verify no errors
- [X] T034 Run quickstart.md validation scenarios from `specs/002-stub-welcome-app/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Builds on US1 component, enhances content and layout
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Builds on US1 component, adds auth-aware navigation

### Within Each User Story

- Tests MUST be written and FAIL before implementation (Constitution Principle III)
- Types and utilities before components
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T002, T003)
- All Foundational tasks marked [P] can run in parallel (T004, T005)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel (T010, T011 for US1; T018, T019 for US2; T023, T024 for US3)
- Polish tasks marked [P] can run in parallel (T028, T029, T030)

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Contract test for welcome content validation in tests/utils/loadWelcomeContent.test.ts"
Task: "Unit tests for visit tracking in tests/utils/visitTracker.test.ts"

# After tests written, implement in parallel:
Task: "Create ErrorBoundary component in src/components/ErrorBoundary/ErrorBoundary.tsx"
Task: "Create WelcomePage component in src/components/WelcomePage/WelcomePage.tsx"
Task: "Create WelcomePage styles in src/components/WelcomePage/WelcomePage.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently - navigate to app, verify welcome page displays with content, visit tracking, and CTA button
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo (enhanced content)
4. Add User Story 3 → Test independently → Deploy/Demo (auth-aware navigation)
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (WelcomePage component)
   - Developer B: User Story 2 (content and layout enhancements)
   - Developer C: User Story 3 (auth state detection and navigation)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- Verify tests fail before implementing (Constitution Principle III - TDD)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
