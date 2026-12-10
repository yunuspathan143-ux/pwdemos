# 01. Playwright + TypeScript Interview Practical Test (Beginner-Friendly Guide)

> **Golden Rule for Interviews:**  
> Always use **built-in user-facing locators** (`getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`).  
> **Never use CSS selectors** (like `#id` or `.class`) or **XPath** (like `//button[@id='submit']`) unless there is no other choice.

---

## Quick Cheat Sheet: Which Built-in Locator Should I Use?

| What you see on the webpage | Built-in Locator to use | Example |
| :--- | :--- | :--- |
| Button, Link, Heading, Checkbox, Radio, Dropdown, Table Row | `page.getByRole(...)` | `page.getByRole('button', { name: 'Login' })` |
| Input box with a `<label>` next to it | `page.getByLabel(...)` | `page.getByLabel('Email')` |
| Input box with hint text inside (`placeholder="..."`) | `page.getByPlaceholder(...)` | `page.getByPlaceholder('Search product...')` |
| Normal visible text or message | `page.getByText(...)` | `page.getByText('Order placed!')` |

---

## 1. Forms & Built-in Locators

### Interview Question
> **Q1:** You are given a Login/Registration form. Automate filling and submitting the form using **only built-in locators** (no CSS, no XPath), and verify that login worked.

**Sample HTML on the page:**
```html
<h1>Login</h1>
<form>
  <label for="email">Email Address</label>
  <input id="email" type="email" />

  <input type="password" placeholder="Enter your password" />

  <button type="submit">Sign In</button>
</form>
```

### Answer (Simple Explanation)
- Use **`getByLabel('Email Address')`** because the email box has a `<label>`.
- Use **`getByPlaceholder('Enter your password')`** because the password box has no `<label>`, only a `placeholder`.
- Use **`getByRole('button', { name: 'Sign In' })`** for the button.
- Always put **`await`** before every Playwright action because browser actions take time.

### Complete TypeScript Script
```ts
import { test, expect } from '@playwright/test';

test('User can fill and submit a form using built-in locators', async ({ page }) => {
  // 1. Open the login page
  await page.goto('https://example.com/login');

  // 2. Check that the heading "Login" is visible
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

  // 3. Type email using getByLabel (matches the <label> text)
  await page.getByLabel('Email Address').fill('yunus@test.com');

  // 4. Type password using getByPlaceholder (matches the placeholder text)
  await page.getByPlaceholder('Enter your password').fill('Password123');

  // 5. Click the button using getByRole
  await page.getByRole('button', { name: 'Sign In' }).click();

  // 6. Verify login succeeded by checking a welcome message on the next page
  await expect(page.getByText('Welcome back')).toBeVisible();
});
```

---

## 2. Fixing Flaky Tests (No `waitForTimeout`)

### Interview Question
> **Q2:** The test below fails randomly (it is flaky) and uses a bad practice (`waitForTimeout`). Fix it using Playwright's **web-first assertions**.

**Flaky Code given by Interviewer:**
```ts
// BAD CODE (Do not do this in interviews!)
await page.getByRole('button', { name: 'Load Data' }).click();
await page.waitForTimeout(5000); // Hardcoded wait! Slow and unreliable.
const text = await page.getByText('Data Loaded').textContent();
expect(text).toBe('Data Loaded');
```

### Answer (Simple Explanation)
- **Never use `page.waitForTimeout(5000)`**:
  - If data loads in 1 second, you waste 4 seconds.
  - If data takes 6 seconds, your test fails!
- **Use `await expect(locator).toBeVisible()` or `.toHaveText()`**:
  - These are called **Web-First Assertions**.
  - Playwright **automatically waits and keeps checking** until the element appears (or until timeout, e.g., 5s or 10s).

### Fixed TypeScript Script
```ts
import { test, expect } from '@playwright/test';

test('Wait properly without waitForTimeout', async ({ page }) => {
  await page.goto('https://example.com/dashboard');

  // Click the button
  await page.getByRole('button', { name: 'Load Data' }).click();

  // GOOD: Playwright automatically waits and retries until 'Data Loaded' appears
  await expect(page.getByText('Data Loaded')).toBeVisible({ timeout: 10000 });
});
```

---

## 3. Strict Mode Violations (Multiple Matching Elements)

### Interview Question
> **Q3:** There are **two "Save" buttons** on the page: one in the main page and one inside a popup dialog. When you run `page.getByRole('button', { name: 'Save' }).click()`, Playwright throws a **Strict Mode Violation** error. How do you fix it cleanly?

### Answer (Simple Explanation)
- **What is Strict Mode?** Playwright protects you! If a locator matches **more than 1 element**, Playwright stops and throws an error so it doesn't click the wrong button.
- **Avoid `.first()` if possible:** Interviewers prefer **scoping** (looking inside a specific box/dialog) or **filtering** (`.filter(...)`) because it is safer if the page layout changes.

### Complete TypeScript Script
```ts
import { test, expect } from '@playwright/test';

test('Handle multiple Save buttons without Strict Mode error', async ({ page }) => {
  await page.goto('https://example.com/profile');

  // Open the Edit Profile popup dialog
  await page.getByRole('button', { name: 'Edit Profile' }).click();

  // WAY 1 (Best): Find the dialog first, then find the Save button INSIDE it
  const profileDialog = page.getByRole('dialog', { name: 'Edit Profile' });
  await profileDialog.getByRole('button', { name: 'Save' }).click();

  // WAY 2: If there are two product cards with "Add to Cart" buttons, use .filter()
  // const laptopCard = page.getByRole('listitem').filter({ hasText: 'MacBook Pro' });
  // await laptopCard.getByRole('button', { name: 'Add to Cart' }).click();

  await expect(page.getByText('Profile updated')).toBeVisible();
});
```

---

## 4. Dropdowns, Checkboxes & Tables

### Interview Question
> **Q4:** How do you:
> 1. Select `'India'` from a Country dropdown,
> 2. Check an `"I agree"` checkbox and verify it is checked, and
> 3. Click the `"Delete"` button in the table row for user `"Rahul"`?

### Answer (Simple Explanation)
- **Dropdown (`<select>`):** Use `getByLabel('Country').selectOption('India')`.
- **Checkbox:** Use `getByRole('checkbox', { name: '...' }).check()` and verify with `toBeChecked()`.
- **Table Row:** Find the row using `getByRole('row').filter({ hasText: 'Rahul' })`, then click the button inside that row!

### Complete TypeScript Script
```ts
import { test, expect } from '@playwright/test';

test('Interact with dropdown, checkbox, and table row', async ({ page }) => {
  await page.goto('https://example.com/users');

  // 1. DROPDOWN: Select 'India' from a <select> dropdown
  const countryDropdown = page.getByLabel('Country');
  await countryDropdown.selectOption('India');
  await expect(countryDropdown).toHaveValue('India');

  // 2. CHECKBOX: Check and verify
  const termsCheckbox = page.getByRole('checkbox', { name: 'I agree to the terms' });
  await termsCheckbox.check();
  await expect(termsCheckbox).toBeChecked();

  // 3. TABLE: Find the specific row containing 'Rahul', then click Delete in that row
  const rahulRow = page.getByRole('row').filter({ hasText: 'Rahul' });
  await rahulRow.getByRole('button', { name: 'Delete' }).click();

  // Verify Rahul's row is gone
  await expect(rahulRow).not.toBeVisible();
});
```

---

## 5. New Tabs (Popups) & JavaScript Alerts (Dialogs)

### Interview Question
> **Q5A (New Tab):** Clicking `"Privacy Policy"` opens a **new browser tab**. Switch to the new tab, verify its heading, and close it.  
> **Q5B (Alert/Confirm):** Clicking `"Delete Account"` triggers a browser **confirm popup**. Click **OK** (`accept`) and verify the message.

### Answer (Simple Explanation)
- **New Tab (`waitForEvent('popup')`):**  
  Start waiting for the new tab **at the same time** as clicking the link using `Promise.all([...])`. That way Playwright never misses the event.
- **Browser Alert / Confirm (`page.on('dialog')`):**  
  Set up the listener **before** clicking the button that triggers the alert.

### Complete TypeScript Script
```ts
import { test, expect } from '@playwright/test';

test('Q5A: Handle a link that opens a new tab', async ({ page }) => {
  await page.goto('https://example.com');

  // Wait for the new tab AND click the link together using Promise.all
  const [newTab] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('link', { name: 'Privacy Policy' }).click(),
  ]);

  // Wait for the new tab to finish loading
  await newTab.waitForLoadState();

  // Check heading inside the NEW tab (notice we use 'newTab', not 'page')
  await expect(newTab.getByRole('heading', { name: 'Privacy Policy' })).toBeVisible();

  // Close the new tab and continue on the original 'page'
  await newTab.close();
});

test('Q5B: Handle a browser alert / confirm dialog', async ({ page }) => {
  await page.goto('https://example.com/settings');

  // 1. Register the dialog listener BEFORE clicking the button
  page.on('dialog', async (dialog) => {
    console.log('Popup message:', dialog.message());
    await dialog.accept(); // Clicks "OK" (use dialog.dismiss() to click "Cancel")
  });

  // 2. Now click the button that triggers the popup
  await page.getByRole('button', { name: 'Delete Account' }).click();

  // 3. Verify result on the page
  await expect(page.getByText('Account deleted')).toBeVisible();
});
```

---

## 6. Page Object Model (POM) & API + UI Chaining

### Interview Question
> **Q6:** Create a clean **Page Object Model (POM)** class in TypeScript for a Login page (using `Page` and `Locator` types), and show how to combine an **API call (`request`)** with a **UI test (`page`)**.

### Answer (Simple Explanation)
- **What is Page Object Model (POM)?**  
  Instead of writing locators inside every test, we put all locators and actions for one page into a **TypeScript `class`**. If a button text changes later, you only fix it in **one file**.
- **TypeScript concepts used here:**
  - `readonly page: Page;` → Stores the Playwright `Page` object (cannot be overwritten).
  - `readonly emailInput: Locator;` → Stores a Playwright `Locator`.
  - `async login(...): Promise<void>` → `Promise<void>` means this `async` function does actions and returns nothing.
  - `interface` → Describes the shape of API data (like `BookingPayload`).

### Part A: Page Object Class (`LoginPage.ts`)
```ts
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  // TypeScript types for class properties
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Built-in locators only!
    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByPlaceholder('Password');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }

  async open(): Promise<void> {
    await this.page.goto('https://example.com/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
}
```

### Part B: Using the POM + API Chaining in a Test (`booking.spec.ts`)
```ts
import { test, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';

// TypeScript interface describes the exact shape of our API request body
interface BookingPayload {
  firstname: string;
  lastname: string;
  totalprice: number;
}

test('Create data via API, then verify it in UI using POM', async ({ page, request }) => {
  // STEP 1 (API): Create a booking directly via API (fast!)
  const payload: BookingPayload = {
    firstname: 'Yunus',
    lastname: 'Pathan',
    totalprice: 200,
  };

  const apiResponse = await request.post('https://example.com/api/bookings', {
    data: payload,
  });
  expect(apiResponse.status()).toBe(201);

  const responseBody = await apiResponse.json();
  const createdId: number = responseBody.id;
  console.log('Created ID from API:', createdId);

  // STEP 2 (UI with POM): Log in and verify the booking appears on the screen
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('yunus@test.com', 'Password123');

  // Verify the data created by API is visible in the UI using built-in locators
  await expect(page.getByText('Yunus Pathan')).toBeVisible();
});
```

---

## Top 5 Quick Questions Interviewers Ask Orally

1. **Why do you prefer `getByRole` over CSS/XPath?**  
   *Answer:* `getByRole` tests the app the same way a real user (and screen reader) sees it. CSS classes change often during UI updates, while button roles and names rarely change.
2. **Why should we never use `waitForTimeout`?**  
   *Answer:* It makes tests slow and flaky. Playwright has built-in auto-waiting and web-first assertions (`await expect(...).toBeVisible()`) that retry automatically.
3. **What is `async` and `await`?**  
   *Answer:* Browser and API actions take time. `await` tells JavaScript to wait for that step to finish before moving to the next line, and `async` marks the function as containing `await`.
4. **What is a Strict Mode violation?**  
   *Answer:* When a locator matches more than one element on the page, Playwright throws an error so you scope it properly (e.g., inside a `dialog` or with `.filter()`).
5. **What is `Promise<void>` in TypeScript?**  
   *Answer:* It is the return type of an `async` function that performs actions (like clicking or filling) without returning any value.
