import { test, expect } from '@playwright/test';

// Website: https://playground.qatools.dev/widgets#table (fast practice site)
// Uses ONLY simple built-in Playwright locators (getByRole, getByPlaceholder)

test('1. Count rows & columns and check first cell', async ({ page }) => {
  await page.goto('https://playground.qatools.dev/widgets#table', { waitUntil: 'domcontentloaded' });

  // Grab the table using built-in getByRole
  const table = page.getByRole('table').first();
  await expect(table).toBeVisible();

  // Count rows (1 header row + 4 data rows = 5)
  const rowCount = await table.getByRole('row').count();
  console.log('Total rows:', rowCount);
  expect(rowCount).toBe(5);

  // Count columns (Id, Name, Age, Role, City = 5)
  const colCount = await table.getByRole('columnheader').count();
  console.log('Total columns:', colCount);
  expect(colCount).toBe(5);

  // Check Name cell (2nd column) of 1st data row
  const nameCell = table.getByRole('row').nth(1).getByRole('cell').nth(1);
  await expect(nameCell).toHaveText('Alice Johnson');
});

test('2. Find a row by name and verify details', async ({ page }) => {
  await page.goto('https://playground.qatools.dev/widgets#table', { waitUntil: 'domcontentloaded' });

  // Filter the table using built-in getByPlaceholder
  await page.getByPlaceholder('Filter table...').fill('Alice');

  // Find Alice's row using built-in getByRole
  const aliceRow = page.getByRole('table').first().getByRole('row', { name: /Alice Johnson/i });

  // Verify role and city inside Alice's row
  await expect(aliceRow).toContainText('QA Engineer');
  await expect(aliceRow).toContainText('Boston');
});

test('3. Check a cell directly by its text', async ({ page }) => {
  await page.goto('https://playground.qatools.dev/widgets#table', { waitUntil: 'domcontentloaded' });

  // Find a cell directly using built-in getByRole('cell')
  const roleCell = page.getByRole('table').first().getByRole('cell', { name: 'QA Engineer' });
  await expect(roleCell).toBeVisible();
});
