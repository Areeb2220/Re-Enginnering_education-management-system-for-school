import { Page } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(path: string = '/') {
    await this.page.goto(path);
  }

  async fillInput(selector: string, value: string) {
    const element = this.page.locator(selector);
    await element.fill('');
    await element.fill(value);
  }

  async selectOption(selector: string, value: string) {
    const element = this.page.locator(selector);
    await element.selectOption(value);
  }
}
