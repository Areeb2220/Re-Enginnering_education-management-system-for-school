import { expect, Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class TeachersPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async verifyHeading() {
    await expect(this.page.getByRole('heading', { level: 1, name: 'Teachers' })).toBeVisible();
  }

  async clickAddTeacher() {
    await this.page.locator('button:has-text("Add teacher")').click();
  }

  async clickCancel() {
    await this.page.locator('button:has-text("Cancel")').click();
  }

  async verifyBasicInfoModalVisible(visible: boolean = true) {
    const modalHeader = this.page.locator('text=Basic Information');
    if (visible) {
      await expect(modalHeader).toBeVisible();
    } else {
      await expect(modalHeader).not.toBeVisible();
    }
  }

  async clickSubmit() {
    await this.page.locator('button[type="submit"]').click();
  }

  async fillTeacherDetails(details: {
    firstName: string;
    lastName: string;
    dob: string;
    gender: string;
    religion: string;
    bloodGroup: string;
    teachingSubject: string;
    username: string;
    email: string;
    password: string;
  }) {
    await this.fillInput('input[name="firstName"]', details.firstName);
    await this.fillInput('input[name="lastName"]', details.lastName);
    await this.fillInput('input[name="dob"]', details.dob);
    await this.selectOption('select[name="gender"]', details.gender);
    await this.selectOption('select[name="religion"]', details.religion);
    await this.selectOption('select[name="bloodGroup"]', details.bloodGroup);
    await this.fillInput('input[name="teachingSubject"]', details.teachingSubject);
    await this.fillInput('input[name="username"]', details.username);
    await this.fillInput('input[name="email"]', details.email);
    await this.fillInput('input[name="password"]', details.password);
  }

  async fillEmergencyContact(details: {
    name: string;
    relationship: string;
    phone: string;
    primaryAddress: string;
  }) {
    await this.fillInput('input[name="emergencyName"]', details.name);
    await this.selectOption('select[name="emergencyRelationship"]', details.relationship);
    await this.fillInput('input[name="emergencyPhone"]', details.phone);
    await this.fillInput('textarea[name="primaryAddress"]', details.primaryAddress);
  }

  getTeacherCard(email: string): Locator {
    // Specifically target the teacher card container to prevent strict mode violations
    return this.page.locator('div.rounded-\\[12px\\]').filter({ hasText: email });
  }

  async verifyTeacherCardVisible(email: string, fullName: string) {
    const card = this.getTeacherCard(email);
    await expect(card).toBeVisible({ timeout: 10000 });
    await expect(card).toContainText(fullName);
  }

  async clickEditTeacher(email: string) {
    const card = this.getTeacherCard(email);
    // Click the Edit action (1st button in the card's actions)
    await card.locator('button').nth(0).click();
  }

  async waitForSubjectValue(expectedValue: string) {
    await expect(this.page.locator('input[name="teachingSubject"]')).toHaveValue(expectedValue);
  }

  async clickDeleteTeacher(email: string) {
    const card = this.getTeacherCard(email);
    // Confirm delete prompt dialog
    this.page.once('dialog', async dialog => {
      await dialog.accept();
    });
    // Click the Delete action (3rd button in the card's actions)
    await card.locator('button').nth(2).click();
  }

  async verifyTeacherCardNotVisible(email: string) {
    const card = this.getTeacherCard(email);
    await expect(card).not.toBeVisible();
  }
}
