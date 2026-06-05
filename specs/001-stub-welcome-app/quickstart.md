# Quickstart Validation Guide: Stub Welcome App

## Prerequisites

- Node.js 18+ installed
- npm or pnpm package manager
- Modern web browser (Chrome, Firefox, Safari, or Edge)

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Validation Scenarios

### Scenario 1: First-Time User Welcome Page

**Steps**:
1. Clear browser localStorage: `localStorage.clear()` in browser console
2. Navigate to `http://localhost:5173/` (or dev server URL)
3. Observe the welcome page

**Expected Outcome**:
- [ ] Welcome page displays as the first screen
- [ ] Title "Welcome to FinControl" (or configured title) is visible
- [ ] Subtitle describing the application's purpose is displayed
- [ ] Detailed description explains what FinControl does
- [ ] Content is readable within 10 seconds (per SC-001)
- [ ] Page renders correctly without horizontal scrolling

**Validate Against**: [data-model.md](data-model.md#WelcomeContent), [contracts/welcome-page-contract.md](contracts/welcome-page-contract.md#BC-001)

### Scenario 2: Returning User Experience

**Steps**:
1. Visit the welcome page once (Scenario 1)
2. Acknowledge/dismiss the welcome page (if CTA or dismiss button exists)
3. Refresh the page or navigate away and back
4. Observe the welcome page behavior

**Expected Outcome**:
- [ ] Welcome page acknowledges previous visit
- [ ] "Welcome back" or similar returning user message is displayed
- [ ] localStorage contains `hasVisited` flag

**Validate Against**: [data-model.md](data-model.md#Returning-User-State), [contracts/welcome-page-contract.md](contracts/welcome-page-contract.md#BC-002)

### Scenario 3: Responsive Design Validation

**Steps**:
1. Open browser DevTools
2. Toggle device toolbar (Ctrl+Shift+M / Cmd+Option+M)
3. Test at the following breakpoints:
   - Mobile: 320px width
   - Tablet: 768px width
   - Desktop: 1024px width
   - Large desktop: 1440px width
   - Ultra-wide: 2560px width

**Expected Outcome**:
- [ ] Content is readable at all breakpoints
- [ ] No horizontal scrolling required
- [ ] Text size is legible (minimum 16px on mobile)
- [ ] CTA button is tappable on mobile (min 44x44px)
- [ ] Layout adapts gracefully between breakpoints

**Validate Against**: [contracts/welcome-page-contract.md](contracts/welcome-page-contract.md#BC-004), Spec SC-004

### Scenario 4: Error Handling

**Steps**:
1. Temporarily rename or corrupt `src/content/welcome.json`
2. Refresh the page
3. Observe the behavior

**Expected Outcome**:
- [ ] Fallback message "Welcome to FinControl" is displayed
- [ ] No crash or blank screen
- [ ] Error is logged to console (not visible to user)
- [ ] No sensitive information exposed

**Validate Against**: Spec FR-005, [contracts/welcome-page-contract.md](contracts/welcome-page-contract.md#BC-003)

### Scenario 5: Accessibility Validation

**Steps**:
1. Enable screen reader (VoiceOver on Mac, NVDA on Windows, or ChromeVox)
2. Navigate the welcome page using keyboard only (Tab, Enter, Space)
3. Verify screen reader announcements

**Expected Outcome**:
- [ ] All content is announced by screen reader
- [ ] Heading hierarchy is correct (h1 → h2)
- [ ] Interactive elements have ARIA labels
- [ ] Focus is visible and follows logical order
- [ ] Buttons activate with Enter/Space keys

**Validate Against**: [contracts/welcome-page-contract.md](contracts/welcome-page-contract.md#AC-001), [contracts/welcome-page-contract.md](contracts/welcome-page-contract.md#AC-002)

### Scenario 6: Offline Functionality

**Steps**:
1. Load the welcome page once
2. Open DevTools → Network tab
3. Set throttling to "Offline"
4. Refresh the page

**Expected Outcome**:
- [ ] Welcome page displays from cache
- [ ] No network errors shown to user
- [ ] Content is fully readable offline

**Validate Against**: Constitution Principle V (Offline-First Reliability)

## Running Tests

```bash
# Run unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

**Expected Outcome**:
- [ ] All tests pass
- [ ] WelcomePage component tests cover rendering, props, and user interactions
- [ ] Coverage meets constitution requirement (90%+ for financial modules - N/A for welcome stub)

## Build Verification

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

**Expected Outcome**:
- [ ] Build completes without errors
- [ ] dist/index.html contains welcome page
- [ ] dist/assets/ contains hashed JS and CSS files
- [ ] Production build loads correctly in browser

## Success Criteria Checklist

| Criteria | Status |
|----------|--------|
| SC-001: Users understand purpose within 10 seconds | ☐ |
| SC-002: Page loads correctly in 95% of page loads | ☐ |
| SC-003: 90% of first-time users identify app purpose | ☐ |
| SC-004: Renders correctly 320px-2560px | ☐ |
