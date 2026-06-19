import { expect, Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ResultsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async verifyHeading() {
    await expect(this.page.getByRole('heading', { level: 1, name: 'Results Manager' })).toBeVisible();
  }

  async clickNewGpaCalculation() {
    await this.page.locator('button:has-text("New GPA Calculation")').click();
  }

  async fillGpaCalculation(details: {
    studentLabel: string;
    term: string;
    scores: string[];
  }) {
    // Choose Student and Term
    await this.page.locator('select').first().selectOption({ label: details.studentLabel });
    await this.page.locator('select').nth(1).selectOption(details.term);

    // Fill score inputs
    for (let i = 0; i < details.scores.length; i++) {
      await this.page.locator('input[type="number"]').nth(i).fill(details.scores[i]);
    }
  }

  async clickSubmit() {
    await this.page.locator('button[type="submit"]').click();
  }

  async verifyStudentResultRow(studentName: string, expectedGrade: string, expectedStatus: string) {
    const resultRow = this.page.locator(`tr:has-text("${studentName}")`);
    await expect(resultRow).toBeVisible({ timeout: 10000 });
    await expect(resultRow).toContainText(expectedGrade);
    await expect(resultRow).toContainText(expectedStatus);
  }
}
