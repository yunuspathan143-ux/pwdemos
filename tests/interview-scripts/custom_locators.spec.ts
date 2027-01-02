import { test, expect } from '@playwright/test';

/**
 * Playwright Concept for Beginners:
 * Locators in Playwright are "lazy" — they don't search the page immediately.
 * You can store a locator in a variable at any time (even before the element appears),
 * and Playwright will find the element when you click, type, or verify it!
 */

test('Example 1: Store locator in a variable before element appears on screen', async ({ page }) => {
  // 1. Go to the fast practice widgets page
  await page.goto('https://playground.qatools.dev/widgets#lazy-reveal', { waitUntil: 'domcontentloaded' });

  // 2. Store the locator in a variable (the message is not on the page yet)
  const message = page.getByText('This block was lazy-loaded after a 1.5s delay.');

  // 3. Click "Load content" button (this triggers the message to appear after 1.5s)
  await page.getByRole('button', { name: 'Load content' }).click();

  // 4. Verify that the message is now visible
  await expect(message).toBeVisible();
});


test('Example 2: Store locator in a variable and perform actions', async ({ page }) => {
  // 1. Go to the fast practice website (replaces slow blogspot site)
  await page.goto('https://playground.qatools.dev/', { waitUntil: 'domcontentloaded' });

  // 2. Store the "Widgets" link locator in a variable using built-in getByRole
  const widgetsLink = page.getByRole('link', { name: 'Widgets', exact: true }).first();

  // 3. Check if the link is visible
  await expect(widgetsLink).toBeVisible();

  // 4. Click the link using the stored variable
  await widgetsLink.click();
});
