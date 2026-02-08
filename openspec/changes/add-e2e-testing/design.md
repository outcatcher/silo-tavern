# E2E Testing Implementation Plan

## Phase 1: Infrastructure Setup

### Task 1.1: Create E2E Test Directory Structure
- Create `tests/02_e2e/playwright` directory
- Set up proper directory structure for Playwright tests
- Create subdirectories for test organization

### Task 1.2: Initialize Playwright Project
- Create package.json with Playwright dependencies
- Install Playwright test framework
- Install Chromium browser support
- Add TypeScript support if needed

### Task 1.3: Configure Playwright for Docker Execution
- Create playwright.config.js with Docker-compatible settings
- Configure Chromium as the test browser
- Set up proper timeouts and retries
- Configure test output and reporting

### Task 1.4: Set Up SillyTavern API Integration
- Create docker-compose.yml for SillyTavern API
- Configure required settings:
  - enableUserAccounts: true
  - enableDiscreetLogin: true
  - disableCsrfProtection: true
- Set up volume mounting for configuration
- Ensure API is accessible to SiloTavern app

### Task 1.5: Add Taskfile Entry for E2E Tests
- Add `test:e2e` task to Taskfile.yml
- Configure task dependencies (Docker, Playwright)
- Set up proper environment variables
- Add task descriptions and preconditions

## Phase 2: Test Implementation

### Task 2.1: Implement Server Creation Tests
- Create server-crud.spec.js test file
- Implement test for navigating to server creation page
- Implement test for filling server details form
- Implement test for submitting form and verifying server appears in list

### Task 2.2: Implement Server Listing Tests
- Extend server-crud.spec.js test file
- Implement test for navigating to server list page
- Implement test for verifying all servers are displayed
- Implement test for checking server card information

### Task 2.3: Implement Server Editing Tests
- Extend server-crud.spec.js test file
- Implement test for selecting existing server for editing
- Implement test for modifying server details
- Implement test for saving changes and verifying updates

### Task 2.4: Implement Server Deletion Tests
- Extend server-crud.spec.js test file
- Implement test for selecting existing server for deletion
- Implement test for confirming deletion
- Implement test for verifying server removal from list

### Task 2.5: Implement Server Connection Tests
- Create server-login.spec.js test file
- Implement test for initiating server connection
- Implement test for verifying connection status updates
- Implement test for handling connection errors

### Task 2.6: Implement Server Authentication Tests
- Extend server-login.spec.js test file
- Implement test for providing authentication credentials
- Implement test for verifying authentication success
- Implement test for accessing server features after login

## Phase 3: Integration and Documentation

### Task 3.1: Integrate E2E Tests with Taskfile Workflows
- Verify `task test:e2e` executes all tests correctly
- Add proper error handling and exit codes
- Ensure tests can run in CI environment
- Add task for running specific test suites

### Task 3.2: Validate Test Execution in CI-like Environment
- Test Docker-based execution locally
- Verify all tests pass with clean SiloTavern build
- Test with different server configurations
- Validate test reports are generated correctly

### Task 3.3: Document E2E Testing Procedures
- Create README.md in tests/02_e2e directory
- Document test execution procedures
- Explain test organization and structure
- Provide troubleshooting guide for common issues

### Task 3.4: Document Maintenance Guidelines
- Explain how to add new test scenarios
- Document Playwright version management
- Provide guidance on updating test dependencies
- Explain how to extend test coverage