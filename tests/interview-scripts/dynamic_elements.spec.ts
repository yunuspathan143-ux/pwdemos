import { test, expect } from '@playwright/test';

/**
 * QUESTION 1: How to handle dynamic elements created at runtime?
 * VERY SIMPLE CODE FOR BEGINNERS
 */

test('1. Automatic waiting for dynamic element to appear', async ({ page }) => {
  // Step 1: Open fast widgets page (lazy-loaded content section)
  await page.goto('https://playground.qatools.dev/widgets#lazy-reveal', { waitUntil: 'domcontentloaded' });

  // Step 2: Click button to start loading the dynamic element (appears after 1.5s)
  await page.getByRole('button', { name: 'Load content' }).click();

  // Step 3: Define built-in locator for the text that will appear later
  const resultText = page.getByText('This block was lazy-loaded after a 1.5s delay.');

  // Step 4: Playwright automatically waits for the element to appear on page!
  await expect(resultText).toBeVisible();
});

test('2. Explicitly wait for dynamic loading spinner to disappear', async ({ page }) => {
  // Step 1: Open fast widgets page (progress / dynamic loading section)
  await page.goto('https://playground.qatools.dev/widgets#progress', { waitUntil: 'domcontentloaded' });

  // Step 2: Click Start button inside progress section
  await page.getByTestId('start-progress').click();

  // Step 3: Wait for the final loaded message using built-in locator
  const loadedMessage = page.getByText('Content loaded asynchronously');
  await loadedMessage.waitFor({ state: 'visible' });

  // Step 4: Check that the final loaded element is visible
  await expect(loadedMessage).toBeVisible();
});
