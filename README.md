# spec-kit-demo

This is a test project for the **spec-kit-extended-flow** preset.

It demonstrates the extended workflow capabilities including documentation, review, and fix commands within the spec-kit ecosystem.

## Purpose

- Validate the `spec-kit-extended-flow` preset in a real project context
- Serve as a sandbox for testing workflow commands and scripts
- Provide a reference implementation for teams adopting the extended flow

## Quick Start

### Install / Reinstall the Preset

```bash
specify preset remove spec-kit-extended-flow && specify preset add --dev ../spec-kit-extended-flow && specify workflow add .specify/presets/spec-kit-extended-flow/workflow.yml
```

### Run the Project

```bash
# Install dependencies
npm install

# Run the dev server
npm run dev

# Run tests
npm test
```
