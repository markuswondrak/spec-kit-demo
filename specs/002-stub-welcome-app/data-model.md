# Data Model: Stub Welcome App

## Entities

### WelcomeContent

Represents the configurable content displayed on the welcome page.

**Fields**:
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| title | string | Yes | 1-100 characters, non-empty | Main headline displayed on welcome page |
| subtitle | string | Yes | 1-200 characters, non-empty | Subtitle describing application purpose |
| description | string | Yes | 1-1000 characters, non-empty | Detailed description of FinControl's value proposition |
| features | FeatureItem[] | No | Each item validated per FeatureItem schema | List of key features/benefits to display |
| ctaText | string | No | Non-empty when ctaLink is provided | Text displayed on call-to-action button |
| ctaLink | string | No | Valid URL/path when ctaText is provided | Destination URL/path for CTA button |

**Validation Rules** (from `loadWelcomeContent.ts`):
- All required fields must be non-empty strings
- Length limits enforced: title (100), subtitle (200), description (1000)
- If `ctaText` is provided, `ctaLink` must also be provided
- Content object must be a valid object (not null, not primitive)

### FeatureItem

Represents a single feature/benefit displayed in the features section.

**Fields**:
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| icon | string | No | Any string | Optional icon/emoji to display with feature |
| title | string | Yes | 1-50 characters, non-empty | Feature title |
| description | string | Yes | 1-200 characters, non-empty | Feature description in plain language |

### VisitState

Represents user visit tracking state stored in localStorage.

**Fields**:
| Field | Type | Storage Key | Description |
|-------|------|-------------|-------------|
| hasVisited | boolean | `hasVisited` | Whether user has previously visited the application |
| lastVisit | ISO 8601 timestamp | `lastVisit` | Timestamp of user's last visit |

**State Transitions**:
- Initial state: `hasVisited = false`, `lastVisit = null`
- After first visit: `hasVisited = true`, `lastVisit = <current timestamp>`
- Subsequent visits: `lastVisit` updated to current timestamp

## Relationships

- `WelcomeContent` contains zero or more `FeatureItem` objects
- `VisitState` is independent; used by `App.tsx` to determine `isReturningUser` prop

## Content Source

Content loaded from `src/content/welcome.json` at build time via dynamic import.
Validation performed by `validateWelcomeContent()` in `loadWelcomeContent.ts`.
