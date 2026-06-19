# QA Test Plan - School Management System

This document outlines the testing scope, strategy, environments, tool specifications, and test cases designed for validating the School Management System.

---

## 1. Test Strategy Overview

### Objective
Ensure that the school management features (Dashboard stats, Student admission, Teacher management, and Results processing) are highly reliable, performant, and correctly handle form input validations and edge cases.

### Methodology
We employ a **hybrid testing pyramid**:
1. **Unit Testing:** Validates isolated controller components and utilities (Jest).
2. **End-to-End (E2E) Testing:** Validates full system integration from the UI through to the database (Playwright).
3. **Autonomous Quality Gate:** A pipeline verifying formatting (linting), compilation (type checking), building, unit testing, and E2E test runs prior to deployment.

---

## 2. Test Environment

| Component | Technology | Local Config |
| :--- | :--- | :--- |
| **Frontend Client** | React, Vite, TS | `http://localhost:5173` |
| **Backend Server** | Node, Express, Mongoose | `http://localhost:5001` |
| **Database** | MongoDB | Local instance |
| **Execution Engine** | Playwright E2E runner | Headless, retries: 1 |

---

## 3. Automation Framework & Design Patterns

### End-to-End Automation Tool
- **Playwright Test Runner** using TypeScript.
- Headless execution enabled by default to run inside CI environments.
- Screenshots captured on failure, trace files zipped on retry.

### Design Pattern: Page Object Model (POM)
To ensure long-term code maintainability, E2E tests are decoupled from DOM structures using page objects. Page objects encapsulate the selectors and action workflows for distinct sections:
- `BasePage`: Shared navigation and custom locator actions.
- `DashboardPage`: Stats card assertions.
- `StudentsPage`: Admission form modal inputs and directory table validation.
- `TeachersPage`: Cancel flows, addition modal, subject edit inputs, and card grid validation.
- `ResultsPage`: GPA calculation dialog selections and pass status rows.

---

## 4. Test Cases & Scenarios

### E2E-TC-01: Dashboard Branding & Stat Cards
- **Type:** Happy Path
- **Description:** Verify the dashboard displays correct operational indicators on load.
- **Verification:** Assert headings, total student stat labels, and active teacher stat labels.

### E2E-TC-02: Student CRUD & Validation Gate
- **Type:** Happy Path + Validation
- **Description:** Enforce complete student lifecycle (create, read, update, delete) and empty form validation checks.
- **Verification:** Attempt empty form submission (modal must remain open), save new student with parent profile, edit name and verify updates, delete student and verify removal.

### E2E-TC-03: Teacher Cancel Flow, Creation, and Updates
- **Type:** Happy Path + Edge Case
- **Description:** Test profile cancel flows, addition, and teaching subject updates.
- **Verification:** Fill fields and cancel (verify modal closes and no profile is added), create a new profile, locate its card by subject and name, change subject, delete profile.

### E2E-TC-04: GPA Calculation Processing
- **Type:** Happy Path
- **Description:** Create student exam results and verify GPA calculation logic.
- **Verification:** Create student, navigate to Results page, calculate GPA, confirm pass indicator and GPA grade (e.g. "A+") displays correctly in the row.
