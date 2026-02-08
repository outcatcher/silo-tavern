## ADDED Requirements

### Requirement: Playwright Test Framework Integration
The system SHALL integrate Playwright as the E2E testing framework with JavaScript support for browser automation.

#### Scenario: Initialize Playwright project
- **WHEN** a developer runs the Playwright initialization command
- **THEN** a Playwright configuration file SHALL be created
- **AND** Playwright dependencies SHALL be added to the project

### Requirement: Docker-Based Browser Execution Environment
The system SHALL use Docker to provide a consistent browser execution environment for E2E tests.

#### Scenario: Execute tests in Docker environment
- **WHEN** a developer runs the E2E test command
- **THEN** tests SHALL execute in a Docker-based Chromium browser
- **AND** test results SHALL be reported to the console

### Requirement: SillyTavern API Integration for Testing
The system SHALL integrate with SillyTavern API via docker-compose for backend services needed during E2E testing.

#### Scenario: Start SillyTavern API with test configuration
- **WHEN** the test execution begins
- **THEN** SillyTavern API SHALL start with the required configuration:
  - enableUserAccounts: true
  - enableDiscreetLogin: true
  - disableCsrfProtection: true
- **AND** the API SHALL be accessible to the SiloTavern application

### Requirement: Taskfile Integration for E2E Tests
The system SHALL integrate E2E test execution into the existing Taskfile workflow.

#### Scenario: Run E2E tests via Taskfile
- **WHEN** a developer executes "task test:e2e"
- **THEN** all E2E tests SHALL execute
- **AND** test results SHALL be displayed
- **AND** the command SHALL return appropriate exit codes

### Requirement: Server CRUD Operation Testing
The system SHALL include E2E tests that validate server creation, reading, updating, and deletion workflows.

#### Scenario: Test server creation workflow
- **WHEN** a user navigates to the server creation page
- **AND** fills in server details
- **AND** submits the form
- **THEN** the new server SHALL appear in the server list

#### Scenario: Test server listing
- **WHEN** a user navigates to the server list page
- **THEN** all servers SHALL be displayed
- **AND** each server's information SHALL be correctly shown

#### Scenario: Test server editing
- **WHEN** a user navigates to the server edit page
- **AND** modifies server details
- **AND** saves the changes
- **THEN** the updated server information SHALL be displayed in the server list

#### Scenario: Test server deletion
- **WHEN** a user deletes the server
- **THEN** the server SHALL be removed from the server list
- **AND** the server SHALL no longer be accessible

### Requirement: Server Login Workflow Testing
The system SHALL include E2E tests that validate server connection and authentication workflows.

#### Scenario: Test server connection
- **WHEN** a user initiates a connection to the server
- **THEN** the connection SHALL be established successfully
- **AND** the server status SHALL update to reflect connectivity

#### Scenario: Test server authentication
- **WHEN** a user provides valid credentials
- **THEN** the authentication SHALL succeed
- **AND** the user SHALL gain access to server features