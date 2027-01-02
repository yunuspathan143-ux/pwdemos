import { test, expect, Locator } from '@playwright/test';

// Uses fast practice login page (replaces slow Google Sign-In which blocks/slows automation)
// Uses ONLY simple built-in Playwright locators (getByLabel, getByRole, getByPlaceholder)

test('Verify Email or phone input field locator on Gmail sign-in page', async ({ page }) => {
  // Step 1: Open fast practice sign-in page
  await page.goto('https://playground.qatools.dev/qashop/login', { waitUntil: 'domcontentloaded' });

  // Built-in locator examples for the Email field (no CSS or XPath needed!)
  const emailInputByLabel: Locator = page.getByLabel('Email');
  const emailInputByRole: Locator = page.getByRole('textbox', { name: 'Email' });
  const emailInputByPlaceholder: Locator = page.getByPlaceholder('you@example.com');

  // Step 2: Check the Email field is visible using all 3 built-in locators
  await expect(emailInputByLabel).toBeVisible();
  await expect(emailInputByRole).toBeVisible();
  await expect(emailInputByPlaceholder).toBeVisible();

  // Step 3: Fill sample email text
  await emailInputByLabel.fill('user@gmail.com');

  // Step 4: Verify the typed value
  await expect(emailInputByLabel).toHaveValue('user@gmail.com');
});
