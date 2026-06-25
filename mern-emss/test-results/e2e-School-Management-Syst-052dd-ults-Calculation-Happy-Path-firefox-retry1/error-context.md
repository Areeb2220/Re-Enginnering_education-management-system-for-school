# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e.spec.ts >> School Management System - E2E POM Suite >> Results Calculation Happy Path
- Location: playwright/e2e.spec.ts:159:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('button:has-text("Add Student")')

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e5]:
    - generic [ref=e6]:
      - img [ref=e8]
      - generic [ref=e15]:
        - heading "Academia" [level=1] [ref=e16]
        - paragraph [ref=e17]: School Management System
    - generic [ref=e18]:
      - heading "Login to your account" [level=2] [ref=e19]
      - paragraph [ref=e20]: Please enter your institutional credentials to log in.
      - generic [ref=e21]:
        - generic [ref=e22]:
          - text: Username or Email
          - generic [ref=e23]:
            - img [ref=e25]
            - textbox "e.g. admin@school.com" [ref=e28]
        - generic [ref=e29]:
          - text: Password
          - generic [ref=e30]:
            - img [ref=e32]
            - textbox "Enter your password" [ref=e35]
        - link "Forget password?" [ref=e37] [cursor=pointer]:
          - /url: "#forgot"
        - button "Log In" [ref=e38] [cursor=pointer]
    - generic [ref=e39]: © 2026 Academia EMS. All rights reserved.
  - generic [ref=e40]:
    - generic [ref=e42]: Management Portal
    - img "School Illustration" [ref=e44]
    - generic [ref=e45]:
      - heading "Empowering Education" [level=3] [ref=e46]
      - paragraph [ref=e47]: Simplifying campus operations and administrative management.
```

# Test source

```ts
  1   | import { expect, Page, Locator } from '@playwright/test';
  2   | import { BasePage } from './BasePage';
  3   | 
  4   | export class StudentsPage extends BasePage {
  5   |   constructor(page: Page) {
  6   |     super(page);
  7   |   }
  8   | 
  9   |   async verifyHeading() {
  10  |     await expect(this.page.getByRole('heading', { level: 1, name: 'Student Directory' })).toBeVisible();
  11  |   }
  12  | 
  13  |   async clickAddStudent() {
> 14  |     await this.page.locator('button:has-text("Add Student")').click();
      |                                                               ^ Error: locator.click: Test timeout of 30000ms exceeded.
  15  |   }
  16  | 
  17  |   async verifyFormModalVisible(visible: boolean = true) {
  18  |     const modalHeader = this.page.locator('h3:has-text("Student Information")');
  19  |     if (visible) {
  20  |       await expect(modalHeader).toBeVisible();
  21  |     } else {
  22  |       await expect(modalHeader).not.toBeVisible();
  23  |     }
  24  |   }
  25  | 
  26  |   async clickSubmit() {
  27  |     await this.page.locator('button[type="submit"]').click();
  28  |   }
  29  | 
  30  |   async fillStudentDetails(details: {
  31  |     firstName: string;
  32  |     lastName: string;
  33  |     legacyId: string;
  34  |     dob: string;
  35  |     gender: string;
  36  |     grade: string;
  37  |     section: string;
  38  |     shift: string;
  39  |     community: string;
  40  |     discount: string;
  41  |   }) {
  42  |     await this.fillInput('input[name="firstName"]', details.firstName);
  43  |     await this.fillInput('input[name="lastName"]', details.lastName);
  44  |     await this.fillInput('input[name="legacyId"]', details.legacyId);
  45  |     await this.fillInput('input[name="dob"]', details.dob);
  46  |     await this.selectOption('select[name="gender"]', details.gender);
  47  |     await this.selectOption('select[name="grade"]', details.grade);
  48  |     await this.selectOption('select[name="section"]', details.section);
  49  |     await this.selectOption('select[name="shift"]', details.shift);
  50  |     await this.selectOption('select[name="community"]', details.community);
  51  |     await this.fillInput('input[name="discount"]', details.discount);
  52  |   }
  53  | 
  54  |   async fillEmergencyContact(details: {
  55  |     name: string;
  56  |     relationship: string;
  57  |     phone: string;
  58  |   }) {
  59  |     await this.fillInput('input[name="emergencyName"]', details.name);
  60  |     await this.selectOption('select[name="emergencyRelationship"]', details.relationship);
  61  |     await this.fillInput('input[name="emergencyPhone"]', details.phone);
  62  |   }
  63  | 
  64  |   async createNewParent(details: {
  65  |     firstName: string;
  66  |     lastName: string;
  67  |     relationship: string;
  68  |     phone: string;
  69  |     email: string;
  70  |     username: string;
  71  |     password: string;
  72  |     primaryAddress: string;
  73  |   }) {
  74  |     await this.page.locator('button:has-text("Create New Parent")').click();
  75  |     await this.fillInput('input[name="parentFirstName"]', details.firstName);
  76  |     await this.fillInput('input[name="parentLastName"]', details.lastName);
  77  |     await this.selectOption('select[name="parentRelationship"]', details.relationship);
  78  |     await this.fillInput('input[name="parentPhone"]', details.phone);
  79  |     await this.fillInput('input[name="parentEmail"]', details.email);
  80  |     await this.fillInput('input[name="parentUsername"]', details.username);
  81  |     await this.fillInput('input[name="parentPassword"]', details.password);
  82  |     await this.fillInput('textarea[name="primaryAddress"]', details.primaryAddress);
  83  |   }
  84  | 
  85  |   getStudentRow(studentId: string): Locator {
  86  |     return this.page.locator(`tr:has-text("${studentId}")`);
  87  |   }
  88  | 
  89  |   async verifyStudentInList(studentId: string, fullName: string) {
  90  |     const row = this.getStudentRow(studentId);
  91  |     await expect(row).toBeVisible({ timeout: 10000 });
  92  |     await expect(row).toContainText(fullName);
  93  |   }
  94  | 
  95  |   async clickEditStudent(studentId: string) {
  96  |     const row = this.getStudentRow(studentId);
  97  |     // Click the Edit action (first button in Actions cell)
  98  |     await row.locator('button').first().click({ force: true });
  99  |   }
  100 | 
  101 |   async waitForFirstNameValue(expectedValue: string) {
  102 |     await expect(this.page.locator('input[name="firstName"]')).toHaveValue(expectedValue);
  103 |     await expect(this.page.locator('select[name="parentId"]')).not.toHaveValue('');
  104 |   }
  105 | 
  106 |   async clickDeleteStudent(studentId: string) {
  107 |     const row = this.getStudentRow(studentId);
  108 |     // Confirm delete prompt dialog
  109 |     this.page.once('dialog', async dialog => {
  110 |       await dialog.accept();
  111 |     });
  112 |     // Click the Delete action (last button in Actions cell)
  113 |     await row.locator('button').last().click({ force: true });
  114 |   }
```