import { test, expect } from '@playwright/test';
import { StudentsPage } from './pages/StudentsPage';

test.describe('School Management System E2E', () => {
  test('should load the dashboard and display student directory', async ({ page }) => {
    const studentsPage = new StudentsPage(page);
    
    // Navigate to the student directory page
    await studentsPage.navigate('/students');

    // Check title
    await expect(page).toHaveTitle(/Modern School Management System/);

    // Verify main header
    await studentsPage.verifyHeading();

    // Wait for actual data to appear (mocked 1s delay)
    await page.waitForTimeout(1500);

    // Verify student records are displayed and not showing loading text
    const studentRows = page.locator('tbody tr');
    await expect(studentRows.first()).not.toContainText('Loading records...');
  });
});
