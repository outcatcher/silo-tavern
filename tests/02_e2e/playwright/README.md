# E2E Tests for SiloTavern

This directory contains end-to-end tests for SiloTavern using Playwright.

## Directory Structure

```
tests/02_e2e/playwright/
├── tests/
│   └── server/                    # Server-related tests
│       └── basic-functionality.spec.js  # Basic browser functionality test
├── playwright.config.js           # Playwright configuration
├── package.json                   # Node.js dependencies
├── Dockerfile                     # Docker image definition
└── docker-compose.yml            # Docker Compose configuration
```

## Running Tests

To run the E2E tests:

```bash
# Run all tests in headless mode
npx playwright test

# Run tests in headed mode (browser visible)
npx playwright test --headed

# Run specific test file
npx playwright test tests/server/basic-functionality.spec.js

# Generate and view HTML report
npx playwright show-report
```

## Test Organization

- `tests/server/` - Tests related to server management functionality
- Future directories will be added for other features

## Prerequisites

- Node.js installed
- Playwright dependencies installed (`npm install`)
- Docker (for containerized browser execution)