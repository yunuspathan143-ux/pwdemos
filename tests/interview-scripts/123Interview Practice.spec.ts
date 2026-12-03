import { test, expect } from '@playwright/test'

/**
 * ============================================================================
 *                REAL-TIME PLAYWRIGHT PRACTICAL INTERVIEW PRACTICE
 * ============================================================================
 * How to run this file in VS Code Terminal:
 *   npx playwright test "tests/interview-scripts/123Interview Practice.spec.ts" --headed
 *
 * Or run in UI Mode (step-by-step visual):
 *   npx playwright test "tests/interview-scripts/123Interview Practice.spec.ts" --ui
 * ============================================================================
 */


/**
 * --------------------------------------------------------------------------
 * EXERCISE 1: Find & Verify the URL and Title of a Web Page
 * --------------------------------------------------------------------------
 * Website: https://www.saucedemo.com/
 *
 * Your Tasks:
 * 1. Navigate to 'https://www.saucedemo.com/'.
 * 2. Get the current page URL and print it in the console.
 * 3. Get the current page Title and print it in the console.
 * 4. Assert (verify) that the URL contains 'saucedemo.com'.
 * 5. Assert (verify) that the Page Title is 'Swag Labs'.
 */

// TODO: Step 1 - Navigate to https://www.saucedemo.com/
// TODO: Step 2 - Get the current URL and print it using console.log()
// TODO: Step 3 - Get the page title and print it using console.log()
// TODO: Step 4 - Assert that the URL contains 'saucedemo.com'
// TODO: Step 5 - Assert that the title is 'Swag Labs'

test('Exercise 1', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  const currenturl = page.url();
  const currenttitle = await page.title();

  console.log('The URL is:', currenturl);
  console.log('The Title is:', currenttitle);

  await expect(page).toHaveURL(/.*saucedemo.com/);
  await expect(page).toHaveTitle('Swag Labs');
}
);




/**
 * --------------------------------------------------------------------------
 * EXERCISE 2: Login Flow (Valid & Invalid Credentials) - Use In-Built Locators
 * --------------------------------------------------------------------------
 * Website: https://www.saucedemo.com/
 *
 * Your Tasks:
 * Part A (Valid Login):
 * 1. Navigate to 'https://www.saucedemo.com/'.
 * 2. Fill Username with 'standard_user' (use getByPlaceholder).
 * 3. Fill Password with 'secret_sauce' (use getByPlaceholder).
 * 4. Click the 'Login' button (use getByRole).
 * 5. Assert that the URL contains 'inventory.html'.
 * 6. Assert that the text 'Products' is visible on the page.
 *
 * Part B (Invalid / Locked Out Login):
 * 1. Navigate to 'https://www.saucedemo.com/'.
 * 2. Fill Username with 'locked_out_user'.
 * 3. Fill Password with 'secret_sauce'.
 * 4. Click 'Login'.
 * 5. Assert that the error message containing 'Sorry, this user has been locked out.' is visible.
 */

test('Exercise 2A: Valid Login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/.*inventory.html/);

  const products = page.getByText('Products');
  await expect(products).toBeVisible();

});

test('Exercise 2B: Invalid Login (Locked Out User)', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Sorry, this user has been locked out.')).toBeVisible();


});

/*
 *
 * Part B (Invalid / Locked Out Login):
 * 1. Navigate to 'https://www.saucedemo.com/'.
 * 2. Fill Username with 'locked_out_user'.
 * 3. Fill Password with 'secret_sauce'.
 * 4. Click 'Login'.
 * 5. Assert that the error message containing 'Sorry, this user has been locked out.' is visible.
 */



/**
 * --------------------------------------------------------------------------
 * EXERCISE 3: Add to Cart, Verify Cart Badge & Cart Page Items
 * --------------------------------------------------------------------------
 * Website: https://www.saucedemo.com/
 *
 * Your Tasks:
 * 1. Navigate to 'https://www.saucedemo.com/' and log in with 'standard_user' / 'secret_sauce'.
 * 2. Verify that 'Sauce Labs Backpack' is visible and its price '$29.99' is visible.
 * 3. Click 'Add to cart' for 'Sauce Labs Backpack' and 'Sauce Labs Bike Light'.
 *    (Challenge: Notice there are multiple 'Add to cart' buttons on the page!)
 * 4. Verify that the shopping cart badge shows '2'.
 * 5. Click the shopping cart icon to open the Cart page and verify the URL contains 'cart.html'.
 * 6. Verify that both 'Sauce Labs Backpack' and 'Sauce Labs Bike Light' are visible in the cart.
 */

test('Exercise 3: Add to Cart and Verify Cart', async ({ page }) => {

});
