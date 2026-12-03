import { test, expect } from '@playwright/test';

// Website: https://the-internet.herokuapp.com/tables

test('1. Count rows & columns and check first cell', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/tables');

  // Grab the first table on the page
  const table = page.getByRole('table').first();

  // Count rows (1 header + 4 data rows = 5)
  const rowCount = await table.getByRole('row').count();
  console.log('Total rows:', rowCount);
  expect(rowCount).toBe(5);

  // Count columns
  const colCount = await table.getByRole('columnheader').count();
  console.log('Total columns:', colCount);
  expect(colCount).toBe(6);

  // Check 1st cell of 1st data row (row 0 is header, row 1 is first data row)
  const firstCell = table.getByRole('row').nth(1).getByRole('cell').first();
  await expect(firstCell).toHaveText('Smith');
});

test('2. Find a row by name and click Edit', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/tables');

  // Find the row for 'Smith'
  const smithRow = page.getByRole('table').first().getByRole('row', { name: 'Smith' });

  // Click 'edit' button/link inside Smith's row
  await smithRow.getByRole('link', { name: 'edit' }).click();

  // Check URL changed
  await expect(page).toHaveURL(/#edit/);
});

test('3. Check a cell directly by its text', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/tables');

  // Find a cell directly using getByRole('cell')
  const emailCell = page.getByRole('table').first().getByRole('cell', { name: 'jsmith@gmail.com' });
  await expect(emailCell).toBeVisible();
});
