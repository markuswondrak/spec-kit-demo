# Contract: WelcomePage Component

## Component Interface

### Props

```typescript
interface WelcomePageProps {
  /** Whether the user has visited before (affects greeting message) */
  isReturningUser?: boolean;
  
  /** Welcome content to display */
  content: WelcomeContent;
  
  /** Called when user dismisses or acknowledges the welcome page */
  onAcknowledge?: () => void;
  
  /** Called when user clicks the CTA button */
  onCtaClick?: () => void;
}
```

### WelcomeContent Interface

```typescript
interface WelcomeContent {
  title: string;
  subtitle: string;
  description: string;
  features?: FeatureItem[];
  ctaText?: string;
  ctaLink?: string;
}

interface FeatureItem {
  icon?: string;
  title: string;
  description: string;
}
```

## Behavioral Contracts

### BC-001: First Visit Display
- **When**: `isReturningUser` is `false` or `undefined`
- **Then**: Display full welcome message with title, subtitle, description, and features
- **And**: Show CTA button if `ctaText` and `ctaLink` are provided

### BC-002: Returning User Display
- **When**: `isReturningUser` is `true`
- **Then**: Display welcome message with acknowledgment of previous visit
- **And**: Optionally show condensed version or "Welcome back" message

### BC-003: Error State
- **When**: Content fails to load or is invalid
- **Then**: Display fallback message: "Welcome to FinControl"
- **And**: Log error to console (not to user)
- **And**: Do not expose sensitive information in error messages

### BC-004: Responsive Rendering
- **When**: Viewport width is 320px to 2560px
- **Then**: Content must be readable without horizontal scrolling
- **And**: Text size must be legible at all breakpoints
- **And**: CTA button must be tappable on mobile (min 44x44px touch target)

## Accessibility Contracts

### AC-001: Screen Reader Support
- Welcome page content must be announced by screen readers
- Heading hierarchy must be semantic (h1 for title, h2 for features)
- ARIA labels must be provided for interactive elements

### AC-002: Keyboard Navigation
- All interactive elements must be reachable via Tab key
- Focus must be visible and follow logical order
- Enter/Space must activate buttons

## Performance Contracts

### PC-001: Load Time
- Welcome component must render within 100ms of mount
- No layout shifts after initial render (CLS < 0.1)

### PC-002: Bundle Size
- Welcome component + styles must not exceed 15KB gzipped
- Content JSON must not exceed 5KB
