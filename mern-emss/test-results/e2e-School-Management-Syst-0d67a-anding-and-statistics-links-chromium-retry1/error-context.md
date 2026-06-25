# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e.spec.ts >> School Management System - E2E POM Suite >> Dashboard loads with accurate branding and statistics links
- Location: playwright/e2e.spec.ts:21:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=Welcome back, admin')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('text=Welcome back, admin')

```

```yaml
- img
- heading "Academia" [level=1]
- paragraph: School Management System
- heading "Login to your account" [level=2]
- paragraph: Please enter your institutional credentials to log in.
- text: Username or Email
- img
- textbox "e.g. admin@school.com"
- text: Password
- img
- textbox "Enter your password"
- link "Forget password?":
  - /url: "#forgot"
- button "Log In"
- text: © 2026 Academia EMS. All rights reserved. Management Portal
- img "School Illustration"
- heading "Empowering Education" [level=3]
- paragraph: Simplifying campus operations and administrative management.
```

# Test source

```ts
  1  | import { expect, Page } from '@playwright/test';
  2  | import { BasePage } from './BasePage';
  3  | 
  4  | export class DashboardPage extends BasePage {
  5  |   constructor(page: Page) {
  6  |     super(page);
  7  |   }
  8  | 
  9  |   async verifyWelcomeMessage() {
> 10 |     await expect(this.page.locator('text=Welcome back, admin')).toBeVisible();
     |                                                                 ^ Error: expect(locator).toBeVisible() failed
  11 |     await expect(this.page.locator('text=Real-time overview of school operations')).toBeVisible();
  12 |   }
  13 | 
  14 |   async verifyMetricCards() {
  15 |     await expect(this.page.locator('text=Total Students').first()).toBeVisible();
  16 |     await expect(this.page.locator('text=Active Teachers').first()).toBeVisible();
  17 |   }
  18 | }
  19 | 
```