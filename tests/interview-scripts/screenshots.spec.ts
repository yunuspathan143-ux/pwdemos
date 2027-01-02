import { test, expect } from '@playwright/test';

/**
 * QUESTION 4: How to take a screenshot in Playwright?
 * VERY SIMPLE CODE FOR BEGINNERS
 */

test('1. Take a basic page screenshot', async ({ page }) => {
  // Step 1: Open website page
  await page.goto('https://example.com');

  // Step 2: Take screenshot of visible area
  await page.screenshot({ path: 'test-results/screenshots/page.png' });
});

test('2. Take a full page screenshot', async ({ page }) => {
  // Step 1: Open fast website page
  await page.goto('https://playground.qatools.dev/', { waitUntil: 'domcontentloaded' });

  // Step 2: Take full page scrollable screenshot
  await page.screenshot({ 
    path: 'test-results/screenshots/full_page.png', 
    fullPage: true 
  });
});

test('3. Take screenshot of a specific element only', async ({ page }) => {
  // Step 1: Open website page
  await page.goto('https://example.com');

  // Step 2: Locate element using built-in locator (example.com no longer has an h1 heading)
  const infoText = page.getByText('This domain is for use in documentation examples');

  // Step 3: Take screenshot of ONLY that single element
  await infoText.screenshot({ path: 'test-results/screenshots/header.png' });
});
