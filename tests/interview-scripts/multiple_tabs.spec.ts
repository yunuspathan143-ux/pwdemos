import { test, expect } from '@playwright/test';

/**
 * QUESTION 3: How to handle multiple tabs in Playwright?
 * VERY SIMPLE CODE FOR BEGINNERS
 */

test('1. Handle new tab opened by clicking a link', async ({ page, context }) => {
  // Step 1: Open fast widgets page (new tab section)
  await page.goto('https://playground.qatools.dev/widgets#newtab', { waitUntil: 'domcontentloaded' });

  // Step 2: Listen for new tab event BEFORE clicking link
  const newTabPromise = context.waitForEvent('page');

  // Step 3: Click link that opens new tab using built-in getByRole
  await page.getByRole('link', { name: /Open example\.com/i }).click();

  // Step 4: Wait and get new tab object
  const newTab = await newTabPromise;

  // Step 5: Check URL on new tab
  await expect(newTab).toHaveURL(/example\.com/);

  // Step 6: Switch back to main tab
  await page.bringToFront();

  // Step 7: Close new tab
  await newTab.close();
});

test('2. Open and switch between multiple tabs manually', async ({ context }) => {
  // Step 1: Open Tab 1
  const tab1 = await context.newPage();
  await tab1.goto('https://playground.qatools.dev/widgets', { waitUntil: 'domcontentloaded' });

  // Step 2: Open Tab 2
  const tab2 = await context.newPage();
  await tab2.goto('https://www.saucedemo.com/', { waitUntil: 'domcontentloaded' });

  // Step 3: Switch to Tab 1 and verify title
  await tab1.bringToFront();
  await expect(tab1).toHaveTitle(/Playground|QATools/i);

  // Step 4: Switch to Tab 2 and verify title
  await tab2.bringToFront();
  await expect(tab2).toHaveTitle(/Swag Labs/);

  // Step 5: Close tabs
  await tab1.close();
  await tab2.close();
});

test('3. Two users logged in at the same time (Separate BrowserContexts)', async ({ browser }) => {
  // 1. Create Incognito Window 1 (for User 1)
  const adminWindow = await browser.newContext();
  const adminTab = await adminWindow.newPage();
  await adminTab.goto('https://www.saucedemo.com/');
  await adminTab.getByPlaceholder('Username').fill('standard_user');
  await adminTab.getByPlaceholder('Password').fill('secret_sauce');
  await adminTab.getByRole('button', { name: 'Login' }).click();
  await expect(adminTab).toHaveURL(/inventory.html/);

  // 2. Create Incognito Window 2 (for User 2)
  const customerWindow = await browser.newContext();
  const customerTab = await customerWindow.newPage();
  await customerTab.goto('https://www.saucedemo.com/');
  await customerTab.getByPlaceholder('Username').fill('problem_user');
  await customerTab.getByPlaceholder('Password').fill('secret_sauce');
  await customerTab.getByRole('button', { name: 'Login' }).click();
  await expect(customerTab).toHaveURL(/inventory.html/);

  // 3. Close both incognito windows when done
  await adminWindow.close();
  await customerWindow.close();
});
