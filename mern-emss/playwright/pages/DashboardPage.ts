import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async verifyWelcomeMessage() {
    await expect(this.page.locator('text=Welcome back, admin')).toBeVisible();
    await expect(this.page.locator('text=Real-time overview of school operations')).toBeVisible();
  }

  async verifyMetricCards() {
    await expect(this.page.locator('text=Total Students').first()).toBeVisible();
    await expect(this.page.locator('text=Active Teachers').first()).toBeVisible();
  }
}
