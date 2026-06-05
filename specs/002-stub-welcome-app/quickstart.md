# Quickstart: Stub Welcome App

## Prerequisites

- Node.js 18+ installed
- npm 9+ installed

## Setup

```bash
# Install dependencies
npm install
```

## Development

```bash
# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`.

## Validation Scenarios

### Scenario 1: First-time User Views Welcome Page

**Steps**:
1. Clear browser localStorage (or open in incognito mode)
2. Run `npm run dev`
3. Open `http://localhost:5173`

**Expected**:
- Welcome page displays with title, subtitle, and description
- Greeting shows "Welcome!" (not "Welcome back!")
- Features section displays if content includes features
- CTA button displays if content includes ctaText and ctaLink

### Scenario 2: Returning User Views Welcome Page

**Steps**:
1. Visit the application once (completes Scenario 1)
2. Refresh or revisit `http://localhost:5173`

**Expected**:
- Greeting shows "Welcome back!"
- Same content displays as first visit
- CTA button may show different text based on auth state (stub: same behavior)

### Scenario 3: Content Validation

**Steps**:
1. Modify `src/content/welcome.json` with invalid content (e.g., empty title)
2. Refresh the page

**Expected**:
- Error state displays with fallback message
- Console shows validation error

### Scenario 4: Run Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage
```

**Expected**:
- All tests pass
- Coverage meets project thresholds (90%+ for financial logic modules)

### Scenario 5: Build for Production

```bash
npm run build
npm run preview
```

**Expected**:
- Build completes without errors
- Preview serves the built application
- Welcome page renders correctly

## References

- Data model: [data-model.md](data-model.md)
- Content contract: [contracts/welcome-content.md](contracts/welcome-content.md)
- Feature spec: [spec.md](spec.md)
