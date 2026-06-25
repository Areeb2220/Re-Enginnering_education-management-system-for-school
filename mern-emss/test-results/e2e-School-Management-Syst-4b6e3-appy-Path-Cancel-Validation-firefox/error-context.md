# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e.spec.ts >> School Management System - E2E POM Suite >> Teacher CRUD Happy Path & Cancel Validation
- Location: playwright/e2e.spec.ts:99:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Teachers', level: 1 })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Teachers', level: 1 })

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
  1   | import { expect, Page, Locator } from '@playwright/test';
  2   | import { BasePage } from './BasePage';
  3   | 
  4   | export class TeachersPage extends BasePage {
  5   |   constructor(page: Page) {
  6   |     super(page);
  7   |   }
  8   | 
  9   |   async verifyHeading() {
> 10  |     await expect(this.page.getByRole('heading', { level: 1, name: 'Teachers' })).toBeVisible();
      |                                                                                  ^ Error: expect(locator).toBeVisible() failed
  11  |   }
  12  | 
  13  |   async clickAddTeacher() {
  14  |     await this.page.locator('button:has-text("Add teacher")').click();
  15  |   }
  16  | 
  17  |   async clickCancel() {
  18  |     await this.page.locator('button:has-text("Cancel")').click();
  19  |   }
  20  | 
  21  |   async verifyBasicInfoModalVisible(visible: boolean = true) {
  22  |     const modalHeader = this.page.locator('text=Basic Information');
  23  |     if (visible) {
  24  |       await expect(modalHeader).toBeVisible();
  25  |     } else {
  26  |       await expect(modalHeader).not.toBeVisible();
  27  |     }
  28  |   }
  29  | 
  30  |   async clickSubmit() {
  31  |     await this.page.locator('button[type="submit"]').click();
  32  |   }
  33  | 
  34  |   async fillTeacherDetails(details: {
  35  |     firstName: string;
  36  |     lastName: string;
  37  |     dob: string;
  38  |     gender: string;
  39  |     religion: string;
  40  |     bloodGroup: string;
  41  |     teachingSubject: string;
  42  |     username: string;
  43  |     email: string;
  44  |     password: string;
  45  |   }) {
  46  |     await this.fillInput('input[name="firstName"]', details.firstName);
  47  |     await this.fillInput('input[name="lastName"]', details.lastName);
  48  |     await this.fillInput('input[name="dob"]', details.dob);
  49  |     await this.selectOption('select[name="gender"]', details.gender);
  50  |     await this.selectOption('select[name="religion"]', details.religion);
  51  |     await this.selectOption('select[name="bloodGroup"]', details.bloodGroup);
  52  |     await this.fillInput('input[name="teachingSubject"]', details.teachingSubject);
  53  |     await this.fillInput('input[name="username"]', details.username);
  54  |     await this.fillInput('input[name="email"]', details.email);
  55  |     await this.fillInput('input[name="password"]', details.password);
  56  |   }
  57  | 
  58  |   async fillEmergencyContact(details: {
  59  |     name: string;
  60  |     relationship: string;
  61  |     phone: string;
  62  |     primaryAddress: string;
  63  |   }) {
  64  |     await this.fillInput('input[name="emergencyName"]', details.name);
  65  |     await this.selectOption('select[name="emergencyRelationship"]', details.relationship);
  66  |     await this.fillInput('input[name="emergencyPhone"]', details.phone);
  67  |     await this.fillInput('textarea[name="primaryAddress"]', details.primaryAddress);
  68  |   }
  69  | 
  70  |   getTeacherCard(email: string): Locator {
  71  |     // Specifically target the teacher card container to prevent strict mode violations
  72  |     return this.page.locator('div.rounded-\\[12px\\]').filter({ hasText: email });
  73  |   }
  74  | 
  75  |   async verifyTeacherCardVisible(email: string, fullName: string) {
  76  |     const card = this.getTeacherCard(email);
  77  |     await expect(card).toBeVisible({ timeout: 10000 });
  78  |     await expect(card).toContainText(fullName);
  79  |   }
  80  | 
  81  |   async clickEditTeacher(email: string) {
  82  |     const card = this.getTeacherCard(email);
  83  |     // Click the Edit action (1st button in the card's actions)
  84  |     await card.locator('button').nth(0).click();
  85  |   }
  86  | 
  87  |   async waitForSubjectValue(expectedValue: string) {
  88  |     await expect(this.page.locator('input[name="teachingSubject"]')).toHaveValue(expectedValue);
  89  |   }
  90  | 
  91  |   async clickDeleteTeacher(email: string) {
  92  |     const card = this.getTeacherCard(email);
  93  |     // Confirm delete prompt dialog
  94  |     this.page.once('dialog', async dialog => {
  95  |       await dialog.accept();
  96  |     });
  97  |     // Click the Delete action (3rd button in the card's actions)
  98  |     await card.locator('button').nth(2).click();
  99  |   }
  100 | 
  101 |   async verifyTeacherCardNotVisible(email: string) {
  102 |     const card = this.getTeacherCard(email);
  103 |     await expect(card).not.toBeVisible();
  104 |   }
  105 | }
  106 | 
```