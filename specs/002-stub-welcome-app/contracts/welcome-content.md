# Contract: Welcome Content JSON

## Description

Defines the structure of the welcome page content file (`src/content/welcome.json`).
This is the contract between content editors and the WelcomePage component.

## Schema

```json
{
  "title": "string (1-100 chars, required)",
  "subtitle": "string (1-200 chars, required)",
  "description": "string (1-1000 chars, required)",
  "features": [
    {
      "icon": "string (optional)",
      "title": "string (1-50 chars, required)",
      "description": "string (1-200 chars, required)"
    }
  ],
  "ctaText": "string (optional, requires ctaLink)",
  "ctaLink": "string (optional, requires ctaText)"
}
```

## Example

```json
{
  "title": "Welcome to FinControl",
  "subtitle": "Your Personal Financial Management Companion",
  "description": "FinControl helps you track expenses, manage budgets, and achieve your financial goals with ease.",
  "features": [
    {
      "icon": "💰",
      "title": "Expense Tracking",
      "description": "Track where your money goes with automatic categorization"
    },
    {
      "icon": "📊",
      "title": "Budget Management",
      "description": "Set and monitor budgets for different spending categories"
    },
    {
      "icon": "🎯",
      "title": "Savings Goals",
      "description": "Set financial goals and track your progress"
    }
  ],
  "ctaText": "Get Started",
  "ctaLink": "/register"
}
```

## Validation Rules

1. `title`, `subtitle`, `description` are required and must be non-empty
2. Length limits: title (100), subtitle (200), description (1000)
3. If `ctaText` is present, `ctaLink` must also be present
4. Each feature item must have non-empty `title` and `description`
5. Feature title max 50 chars, description max 200 chars
6. Content must use plain language understandable by non-technical users (FR-008)
