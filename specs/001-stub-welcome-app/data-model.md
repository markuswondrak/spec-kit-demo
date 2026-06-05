# Data Model: Stub Welcome App

## Entities

### WelcomeContent

Static content displayed on the welcome page.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | Yes | Main heading displayed at the top of the welcome page |
| `subtitle` | string | Yes | Brief tagline describing the application's purpose |
| `description` | string | Yes | Detailed explanation of what the application does |
| `features` | FeatureItem[] | No | Optional list of key features to highlight |
| `ctaText` | string | No | Call-to-action button text (e.g., "Get Started") |
| `ctaLink` | string | No | Destination URL/path for the CTA button |

### FeatureItem

Individual feature highlight within the welcome content.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `icon` | string | No | Icon identifier or emoji representing the feature |
| `title` | string | Yes | Short feature name |
| `description` | string | Yes | Brief explanation of the feature |

## Validation Rules

| Rule | Entity | Field | Constraint |
|------|--------|-------|------------|
| VR-001 | WelcomeContent | `title` | Non-empty, max 100 characters |
| VR-002 | WelcomeContent | `subtitle` | Non-empty, max 200 characters |
| VR-003 | WelcomeContent | `description` | Non-empty, max 1000 characters |
| VR-004 | WelcomeContent | `ctaText` | If present, `ctaLink` must also be present |
| VR-005 | FeatureItem | `title` | Non-empty, max 50 characters |
| VR-006 | FeatureItem | `description` | Non-empty, max 200 characters |

## State Transitions

Not applicable - WelcomeContent is static and does not have runtime state changes.

## Content Schema (JSON)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["title", "subtitle", "description"],
  "properties": {
    "title": {
      "type": "string",
      "maxLength": 100
    },
    "subtitle": {
      "type": "string",
      "maxLength": 200
    },
    "description": {
      "type": "string",
      "maxLength": 1000
    },
    "features": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["title", "description"],
        "properties": {
          "icon": { "type": "string" },
          "title": { "type": "string", "maxLength": 50 },
          "description": { "type": "string", "maxLength": 200 }
        }
      }
    },
    "ctaText": { "type": "string" },
    "ctaLink": { "type": "string" }
  }
}
```

## Returning User State

| Field | Type | Storage | Description |
|-------|------|---------|-------------|
| `hasVisited` | boolean | localStorage | Tracks if user has previously visited the welcome page |
| `lastVisit` | ISO 8601 string | localStorage | Timestamp of the user's most recent visit |
