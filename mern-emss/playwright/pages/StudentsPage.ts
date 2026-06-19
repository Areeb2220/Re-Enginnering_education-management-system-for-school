import { expect, Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class StudentsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async verifyHeading() {
    await expect(this.page.getByRole('heading', { level: 1, name: 'Student Directory' })).toBeVisible();
  }

  async clickAddStudent() {
    await this.page.locator('button:has-text("Add Student")').click();
  }

  async verifyFormModalVisible(visible: boolean = true) {
    const modalHeader = this.page.locator('h3:has-text("Student Information")');
    if (visible) {
      await expect(modalHeader).toBeVisible();
    } else {
      await expect(modalHeader).not.toBeVisible();
    }
  }

  async clickSubmit() {
    await this.page.locator('button[type="submit"]').click();
  }

  async fillStudentDetails(details: {
    firstName: string;
    lastName: string;
    legacyId: string;
    dob: string;
    gender: string;
    grade: string;
    section: string;
    shift: string;
    community: string;
    discount: string;
  }) {
    await this.fillInput('input[name="firstName"]', details.firstName);
    await this.fillInput('input[name="lastName"]', details.lastName);
    await this.fillInput('input[name="legacyId"]', details.legacyId);
    await this.fillInput('input[name="dob"]', details.dob);
    await this.selectOption('select[name="gender"]', details.gender);
    await this.selectOption('select[name="grade"]', details.grade);
    await this.selectOption('select[name="section"]', details.section);
    await this.selectOption('select[name="shift"]', details.shift);
    await this.selectOption('select[name="community"]', details.community);
    await this.fillInput('input[name="discount"]', details.discount);
  }

  async fillEmergencyContact(details: {
    name: string;
    relationship: string;
    phone: string;
  }) {
    await this.fillInput('input[name="emergencyName"]', details.name);
    await this.selectOption('select[name="emergencyRelationship"]', details.relationship);
    await this.fillInput('input[name="emergencyPhone"]', details.phone);
  }

  async createNewParent(details: {
    firstName: string;
    lastName: string;
    relationship: string;
    phone: string;
    email: string;
    username: string;
    password: string;
    primaryAddress: string;
  }) {
    await this.page.locator('button:has-text("Create New Parent")').click();
    await this.fillInput('input[name="parentFirstName"]', details.firstName);
    await this.fillInput('input[name="parentLastName"]', details.lastName);
    await this.selectOption('select[name="parentRelationship"]', details.relationship);
    await this.fillInput('input[name="parentPhone"]', details.phone);
    await this.fillInput('input[name="parentEmail"]', details.email);
    await this.fillInput('input[name="parentUsername"]', details.username);
    await this.fillInput('input[name="parentPassword"]', details.password);
    await this.fillInput('textarea[name="primaryAddress"]', details.primaryAddress);
  }

  getStudentRow(studentId: string): Locator {
    return this.page.locator(`tr:has-text("${studentId}")`);
  }

  async verifyStudentInList(studentId: string, fullName: string) {
    const row = this.getStudentRow(studentId);
    await expect(row).toBeVisible({ timeout: 10000 });
    await expect(row).toContainText(fullName);
  }

  async clickEditStudent(studentId: string) {
    const row = this.getStudentRow(studentId);
    // Click the Edit action (first button in Actions cell)
    await row.locator('button').first().click({ force: true });
  }

  async waitForFirstNameValue(expectedValue: string) {
    await expect(this.page.locator('input[name="firstName"]')).toHaveValue(expectedValue);
    await expect(this.page.locator('select[name="parentId"]')).not.toHaveValue('');
  }

  async clickDeleteStudent(studentId: string) {
    const row = this.getStudentRow(studentId);
    // Confirm delete prompt dialog
    this.page.once('dialog', async dialog => {
      await dialog.accept();
    });
    // Click the Delete action (last button in Actions cell)
    await row.locator('button').last().click({ force: true });
  }

  async verifyStudentNotInList(studentId: string) {
    const row = this.getStudentRow(studentId);
    await expect(row).not.toBeVisible();
  }
}
