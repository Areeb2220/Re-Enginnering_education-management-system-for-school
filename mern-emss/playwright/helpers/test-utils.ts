import { Page } from '@playwright/test';

/**
 * Generate a unique number sequence for clean data runs.
 */
export function getUniqueId(): string {
  return `GR-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

/**
 * Generate a random email address.
 */
export function getUniqueEmail(prefix: string): string {
  return `${prefix.toLowerCase()}.${Date.now()}@example.com`;
}

/**
 * Common form filler helper to simplify test logic.
 */
export async function fillInput(page: Page, selector: string, value: string) {
  const element = page.locator(selector);
  await element.fill('');
  await element.fill(value);
}

/**
 * Common dropdown selector helper.
 */
export async function selectOption(page: Page, selector: string, value: string) {
  const element = page.locator(selector);
  await element.selectOption(value);
}
