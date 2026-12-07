# Playwright Framework, API & CI/CD — Master Interview Guide

> One unified, beginner-friendly yet production-grade interview handbook combining Playwright fundamentals, POM framework architecture, API & network mocking, BDD/Cucumber, Git & CI/CD pipelines, and 20 tricky real-world scenario Q&As.

---

## Table of Contents.

1. [Part 1: 2-Minute Master Elevator Pitch & Architecture](#part-1-2-minute-master-elevator-pitch--architecture)
2. [Part 2: Step-by-Step Playwright Q&A from Scratch (Q1–Q28)](#part-2-step-by-step-playwright-qa-from-scratch-q1q28)
3. [Part 3: Mini-Framework Code Walkthrough (POM + Fixtures + API/UI)](#part-3-mini-framework-code-walkthrough-pom--fixtures--apiui)
4. [Part 4: API Automation & Network Mocking (`request` & `page.route`)](#part-4-api-automation--network-mocking-request--pageroute)
5. [Part 5: BDD with Playwright (POM + Cucumber / Gherkin)](#part-5-bdd-with-playwright-pom--cucumber--gherkin)
6. [Part 6: Git, GitHub Actions CI/CD & GitLab CI/CD](#part-6-git-github-actions-cicd--gitlab-cicd)
7. [Part 7: Tricky Real-World Scenario Questions (20 Q&As)](#part-7-tricky-real-world-scenario-questions-20-qas)
8. [Part 8: CLI Commands Quick Cheat Sheet](#part-8-cli-commands-quick-cheat-sheet)

---

# Part 1: 2-Minute Master Elevator Pitch & Architecture

## The 2-Minute Master Elevator Pitch

When the interviewer asks:  
> *"Have you built a framework from scratch? Can you explain your framework architecture?"*

**Deliver this structured 5-part response:**

> *"Yes, I have built a Playwright automation framework from scratch using **TypeScript**.*
>
> *Our framework is structured around the **Page Object Model (POM)** design pattern for high maintainability and clean separation of concerns across 5 key layers:*
> 1. ***Page Object Layer (`pages/`):** Every application screen has a dedicated class encapsulating user-facing locators (`getByRole`, `getByLabel`, `getByText`) and high-level async action methods.*
> 2. ***Test Layer (`tests/`):** Specs contain only business test logic and assertions, tagged with `@smoke` and `@regression`, without raw selectors.*
> 3. ***Fixtures, Data & Utilities Layer (`fixtures/`, `test-data/`, `utils/`):** We externalize test data into JSON files, use **custom Playwright fixtures** to inject Page Objects and handle teardown, use **`storageState`** to reuse authenticated sessions, and use Playwright's `request` fixture for fast API setup/teardown.*
> 4. ***Configuration Layer (`playwright.config.ts`):** Manages global timeouts, cross-browser projects (Chromium, Firefox, WebKit), CI retries, parallel workers, and failure artifacts (screenshots, videos, and trace files).*
> 5. ***CI/CD & Reporting Layer:** A dual-stage **GitHub Actions** pipeline runs tests on Ubuntu runners in the CI stage and deploys the interactive Playwright HTML report to **GitHub Pages** in the CD stage."*

---

## Framework Architecture Visual & Layers

![Typical Playwright Automation Framework Architecture](./playwright_framework_architecture.jpg)

```text
┌────────────────────────────────────────────────────────┐
│  1. TEST LAYER (tests/)                                │
│     smoke/login.spec.ts, regression/checkout.spec.ts   │
└───────────────────────────┬────────────────────────────┘
                            │ Calls page actions from
                            ▼
┌────────────────────────────────────────────────────────┐
│  2. PAGE OBJECT MODEL - POM (pages/)                   │
│     BasePage.ts, LoginPage.ts, DashboardPage.ts        │
└───────────────────────────┬────────────────────────────┘
                            │ Uses reusable tools from
                            ▼
┌────────────────────────────────────────────────────────┐
│  3. FIXTURES & UTILITIES (fixtures/, utils/)           │
│     Custom fixtures, storageState (auth.json), API     │
└───────────────────────────┬────────────────────────────┘
                            │ Feeds data from
                            ▼
┌────────────────────────────────────────────────────────┐
│  4. TEST DATA LAYER (test-data/)                       │
│     users.json, products.json, .env secrets            │
└───────────────────────────┬────────────────────────────┘
                            │ Controlled by
                            ▼
┌────────────────────────────────────────────────────────┐
│  5. CONFIGURATION LAYER (playwright.config.ts)         │
│     Browsers, Timeouts, Retries, Traces, Projects      │
└───────────────────────────┬────────────────────────────┘
                            │ Automated & Hosted by
                            ▼
┌────────────────────────────────────────────────────────┐
│  6. CI/CD & REPORTING LAYER                            │
│     GitHub Actions (CI) ──▶ GitHub Pages (CD)          │
└────────────────────────────────────────────────────────┘
```

### Standard Enterprise Project Layout

```text
my-playwright-framework/
├── .github/workflows/playwright.yml   # Dual-stage CI/CD pipeline
├── pages/
│   ├── BasePage.ts                    # Shared base methods (navigation, waits)
│   ├── LoginPage.ts                   # Login page locators & methods
│   └── DashboardPage.ts               # Dashboard page locators & methods
├── fixtures/
│   └── appFixtures.ts                 # Extended test fixtures
├── tests/
│   ├── smoke/login.spec.ts            # @smoke tests
│   └── regression/checkout.spec.ts    # @regression tests
├── test-data/
│   ├── users.json                     # External test data
│   └── testConfig.json
├── utils/
│   └── apiHelper.ts                   # API requests for data setup/teardown
├── playwright.config.ts               # Central configuration
├── package.json
└── tsconfig.json
```

---

# Part 2: Step-by-Step Playwright Q&A from Scratch (Q1–Q28)

## Step 1: The Basics (What & Why)

**Q1. What is Playwright?**  
**A:** Playwright is an open-source end-to-end (E2E) testing and browser automation framework developed by Microsoft. It opens real browsers, interacts with web pages (clicking, typing, scrolling), and verifies application behavior.

**Q2. Which browsers, operating systems, and languages does Playwright support?**  
**A:**  
- **Browsers:** Chromium (Chrome, Edge, Brave, Opera), Firefox (Gecko), and WebKit (Safari engine).  
- **OS:** Windows, macOS, and Linux.  
- **Languages:** TypeScript/JavaScript (most popular), Python, Java, and C# (.NET).

**Q3. What is WebKit, and why does Playwright include it?**  
**A:** **WebKit** is Apple's open-source browser engine powering **Safari** (macOS, iOS, iPadOS) and all iOS browsers. Because Safari cannot be installed on Windows or Linux, Playwright bundles WebKit so teams can test Safari compatibility on Windows laptops and Linux CI servers.

**Q4. Why did you choose Playwright over Selenium or Cypress?**  
**A:**  
- **Compared to Selenium:** Selenium sends separate HTTP/WebDriver commands per action and often needs manual waits. Playwright uses a single persistent **WebSocket connection** directly to the browser, executes faster, provides **auto-waiting**, and bundles Test Runner, Codegen, UI Mode, and Trace Viewer.
- **Compared to Cypress:** Cypress executes inside the browser's JS loop, making multi-tab, cross-origin, iframe, and WebKit/Safari testing harder. Playwright runs outside the browser process, so multi-tab, multi-domain, iframe, and cross-engine testing work natively.

**Q5. Can Playwright test mobile apps?**  
**A:** Playwright tests **mobile websites** by emulating mobile viewports, user agents, and touch events (e.g., iPhone 12, Pixel 5). It cannot test native Android `.apk` or iOS `.ipa` mobile apps—for native apps, tools like Appium are used.

---

## Step 2: Architecture (`Browser`, `BrowserContext`, `Page`)

**Q6. How does Playwright talk to a browser internally?**  
**A:** Playwright launches the browser and opens a persistent, two-way **WebSocket connection** using browser DevTools protocols. Because the connection stays open, Playwright receives DOM, network, and console events immediately and executes commands with minimal latency.

**Q7. What is the difference between `Browser`, `BrowserContext`, and `Page` (and how do you close a tab)?**  
**A:** Think of Google Chrome:
```text
Browser  ──▶  BrowserContext  ──▶  Page
(Chrome)      (Incognito profile)   (Single tab)
```
- **`Browser`**: The browser process itself (Chromium/Firefox/WebKit). Heavy to launch, so reused across tests.
- **`BrowserContext`**: An isolated incognito-like session with its own cookies, cache, and `localStorage`. Cheap to create in milliseconds.
- **`Page`**: A single tab or popup inside a `BrowserContext`.
```ts
const adminContext = await browser.newContext();
const adminTab = await adminContext.newPage();
await adminTab.close();    // Closes only this tab
await adminContext.close(); // Closes the entire incognito window + cookies
```

---

## Step 3: Locators & Basic Actions

**Q8. What is a Locator, and why is it better than `page.$()` (`ElementHandle`)?**  
**A:** A **Locator** is a lazy recipe to find an element.  
- `page.$()` (`ElementHandle`) queries the DOM **immediately once** and breaks ("stale element") if the UI re-renders.  
- `page.locator()` re-queries the DOM freshly on every action/assertion and **auto-waits** for the element to be ready.

**Q9. What are Playwright's 7 built-in user-facing locators?**  
**A:** Playwright prioritizes locators that match how a human user perceives the page:

| Locator | When to Use | Example |
| :--- | :--- | :--- |
| **`getByRole()`** | Buttons, links, headings, checkboxes (top priority) | `page.getByRole('button', { name: 'Login' })` |
| **`getByLabel()`** | Form inputs with an associated `<label>` | `page.getByLabel('Email')` |
| **`getByPlaceholder()`** | Inputs with placeholder hint text | `page.getByPlaceholder('Username')` |
| **`getByText()`** | Visible text on screen | `page.getByText('Welcome back')` |
| **`getByTestId()`** | Custom QA attribute `data-testid="..."` | `page.getByTestId('cart-icon')` |
| **`getByAltText()`** | Images by `alt="..."` text | `page.getByAltText('Company Logo')` |
| **`getByTitle()`** | Elements with a `title="..."` attribute | `page.getByTitle('Close')` |

**Q10. What is a Strict Mode Violation?**  
**A:** By default, Playwright locators expect **exactly 1** matching element. If a locator matches 2 or more elements, Playwright throws a Strict Mode error so you don't accidentally click the wrong element. Fix it by making the locator more specific (or chaining `.filter()` / `.first()` / `.last()`).

**Q11. What are the common Playwright UI actions?**  
**A:**
```ts
await page.goto('https://www.saucedemo.com/');
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Password').pressSequentially('secret_sauce', { delay: 100 });
await page.getByRole('button', { name: 'Login' }).click();
await page.getByRole('button', { name: 'Edit' }).dblclick();
await page.getByLabel('I agree').check();
await page.getByLabel('I agree').uncheck();
await page.locator('#country').selectOption('India');
await page.keyboard.press('Enter');
await page.getByText('Profile').hover();
```

**Q12. What is the difference between `.fill()` and `.pressSequentially()`?**  
**A:**

| Feature | `.fill()` | `.pressSequentially()` |
| :--- | :--- | :--- |
| **Behavior** | Clears field & sets value at once | Types one character at a time |
| **Speed** | Fast (95% of cases) | Slower (optional `delay`) |
| **Clears existing text?** | **Yes** | **No** |
| **Fires `keydown`/`keyup`?** | No | **Yes** |
| **Best for** | Normal forms | Autocomplete search bars, OTP inputs |

---

## Step 4: Auto-Waiting & Custom Waits

**Q13. How does Auto-Waiting work in Playwright?**  
**A:** Before actions like `.click()`, Playwright automatically runs **actionability checks** and waits until the element is:
1. Attached to the DOM
2. Visible
3. Stable (not animating/moving)
4. Receiving pointer events (not covered by an overlay)
5. Enabled

**Q14. Why should you avoid `page.waitForTimeout()`, and what should you use instead?**  
**A:** `waitForTimeout(3000)` is a hardcoded sleep—it wastes time when the page loads quickly and still fails if CI is slower. Use condition-based waits instead:
```ts
await expect(page.getByText('Success')).toBeVisible({ timeout: 10000 });
await page.waitForURL('**/dashboard');
await page.waitForResponse((res) => res.url().includes('/api/login') && res.status() === 200);
```

---

## Step 5: Assertions & Sync vs. Async Methods

**Q15. What are Web-First Assertions?**  
**A:** Assertions with `expect(locator)` that **automatically retry** until the condition becomes true or the timeout expires (default 5s):
```ts
await expect(page).toHaveURL('https://www.saucedemo.com/');
await expect(page).toHaveTitle('Swag Labs');
await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
await expect(page.getByText('Error')).not.toBeVisible();
await expect(page.locator('.title')).toHaveText('Products');          // Exact text
await expect(page.locator('.error')).toContainText('locked out');    // Partial text
await expect(page.getByPlaceholder('Username')).toHaveValue('standard_user');
await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
```

**Q16. What is the difference between Hard Assertions and Soft Assertions?**  
**A:**  
- **Hard (`expect(...)`):** Stops the test immediately on failure.  
- **Soft (`expect.soft(...)`):** Logs the failure and keeps running the rest of the test so multiple failures are reported in one run.

**Q17. Why does `page.url()` NOT need `await`, while `await page.title()` DOES?**  
**A:** `page.url()` is **synchronous** because Playwright already tracks the current URL in memory. `await page.title()` is **asynchronous** because Playwright queries the live browser page for the document title.

---

## Step 6: Test Runner, Config & Fixtures

**Q18. What is `@playwright/test`, and what goes in `playwright.config.ts`?**  
**A:** `@playwright/test` is Playwright's built-in test runner (discovery, assertions, parallelism, retries, reporters, traces). `playwright.config.ts` centralizes `testDir`, `projects` (browsers/viewports/apps), `timeout`, `retries`, `workers`, `use` (`baseURL`, `screenshot`, `video`, `trace`), and `reporter`.

**Q19. What are Fixtures in Playwright?**  
**A:** Fixtures provide isolated setup and teardown injected into tests (`{ page, context, request }`). You can extend `test` with **custom fixtures** (e.g., `loginPage`, `authenticatedPage`, `testOrder`) so setup and cleanup happen automatically per test without `beforeEach` boilerplate.

**Q20. How do you run tests in parallel, or run/skip specific tests?**  
**A:**  
- Playwright runs test **files** in parallel across worker processes (`fullyParallel: true` also runs tests inside the same file in parallel).  
- Use `test.only(...)` to focus on one test, `test.skip(...)` to skip one, and `--grep @smoke` to filter by tag.

---

## Step 7: Framework Design Patterns

**Q21. What is the Page Object Model (POM), and why use it?**  
**A:** POM represents each web page/component as a class storing its locators and business actions. Test files call readable methods like `loginPage.login(user, pass)` without raw selectors, reducing duplication and centralizing maintenance when UI changes.

**Q22. How do you manage test data and secrets?**  
**A:** Store static inputs in `test-data/*.json`, generate unique dynamic values with helpers (timestamps/Faker), and inject sensitive credentials via **environment variables** (`process.env`) and **GitHub Encrypted Secrets**—never hardcode passwords in code.

**Q23. How do you avoid logging in through the UI before every test (`storageState`)?**  
**A:** Log in once in a setup step and save cookies + `localStorage` via:
```ts
await page.context().storageState({ path: 'auth.json' });
```
Then load `storageState: 'auth.json'` in `playwright.config.ts` or `test.use({ storageState: 'auth.json' })` so tests start already logged in.

**Q24. How do you support multiple apps in one framework without copy-pasting code?**  
**A:**  
1. Define multiple **`projects`** in `playwright.config.ts` (each with its own `name`, `testDir`, `baseURL`, and `storageState`).  
2. Share `BasePage`, common UI components (`Header`, `Modal`), API helpers, and custom fixtures in `common/` and `utils/`.  
3. Keep only app-specific pages/tests in `pages/admin-app/`, `pages/customer-app/`.  
4. Use `.env` configs with relative `page.goto('/login')`.

---

## Step 8: Classic Browser Handling (Tabs, iFrames, Alerts, Files)

**Q25. How do you handle multiple tabs or popups?**  
**A:** Wait for `'page'` while clicking:
```ts
const [newTab] = await Promise.all([
  context.waitForEvent('page'),
  page.getByRole('link', { name: 'Help' }).click(),
]);
await expect(newTab).toHaveTitle('Help Center');
await newTab.close();
```

**Q26. How do you handle `iframe`s and JavaScript `alert`/`confirm` dialogs?**  
**A:**  
- **iFrames:** Use `page.frameLocator('#card-iframe')`:
  ```ts
  const frame = page.frameLocator('#card-iframe');
  await frame.getByPlaceholder('Card Number').fill('4111222233334444');
  await frame.getByRole('button', { name: 'Pay' }).click();
  ```
- **Dialogs:** Register `page.on('dialog', ...)` *before* the click that triggers it:
  ```ts
  page.on('dialog', async (dialog) => {
    console.log(dialog.message());
    await dialog.accept(); // or dialog.dismiss()
  });
  await page.getByRole('button', { name: 'Delete' }).click();
  ```

**Q27. How do you validate File Upload and File Download?**  
**A:**
```ts
// 1. File Upload + Validation
await page.locator('#file-upload').setInputFiles('sample.txt');
await page.getByRole('button', { name: 'Upload' }).click();
await expect(page.getByText('File Uploaded!')).toBeVisible();
await expect(page.locator('#uploaded-files')).toHaveText('sample.txt');

// 2. File Download + Validation
import fs from 'fs';
const [download] = await Promise.all([
  page.waitForEvent('download'),
  page.getByRole('link', { name: 'sample.txt' }).click(),
]);
expect(download.suggestedFilename()).toBe('sample.txt');
const filePath = './downloads/sample.txt';
await download.saveAs(filePath);
expect(fs.existsSync(filePath)).toBe(true);
```

---

## Step 9: Debugging

**Q28. What debugging tools does Playwright provide?**  
**A:**  
1. **Playwright Trace Viewer (`trace: 'on-first-retry'`):** Time-travel `.zip` viewer showing DOM snapshots before/after every action, console logs, network requests, and screenshots.  
2. **UI Mode (`npx playwright test --ui`):** Interactive visual test runner with step-by-step time travel.  
3. **Debug Mode (`npx playwright test --debug`):** Playwright Inspector for line-by-line stepping.  
4. **Codegen (`npx playwright codegen <url>`):** Records clicks and generates Playwright code automatically.  
5. **Failure Artifacts:** `screenshot: 'only-on-failure'` and `video: 'retain-on-failure'` in `playwright.config.ts`.

---

# Part 3: Mini-Framework Code Walkthrough (POM + Fixtures + API/UI)

## 1. `playwright.config.ts` (The Control Center)

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',                      // 1. Folder where Playwright looks for *.spec.ts files
  fullyParallel: true,                     // 2. Run tests inside the same file in parallel too
  retries: process.env.CI ? 2 : 0,         // 3. On CI retry failed tests up to 2 times; locally 0
  workers: process.env.CI ? 2 : undefined, // 4. Control parallel CPU workers in CI
  reporter: [['html', { open: 'never' }]], // 5. Generate an HTML report after test run

  use: {
    baseURL: 'https://shop.example.com',   // 6. Lets tests use page.goto('/login') instead of full URL
    trace: 'on-first-retry',               // 7. Record full trace (DOM, network, console) only when retrying
    screenshot: 'only-on-failure',         // 8. Capture screenshot automatically if a test fails
    video: 'retain-on-failure',            // 9. Keep video only for failed tests to save disk space
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});
```

## 2. `pages/LoginPage.ts` (Page Object Model)

```ts
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly errorBanner: Locator;

  constructor(page: Page) {
    this.page = page;
    // User-facing locators defined once (lazy: not queried until used)
    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Password');
    this.signInButton = page.getByRole('button', { name: 'Sign in' });
    this.errorBanner = page.getByRole('alert');
  }

  async goto() {
    await this.page.goto('/login'); // Uses baseURL from playwright.config.ts
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async expectErrorMessage(text: string) {
    await expect(this.errorBanner).toContainText(text);
  }
}
```

## 3. `fixtures/appFixtures.ts` (Custom Fixture)

```ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type MyFixtures = {
  loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page); // Setup: instantiate Page Object
    await use(loginPage);                  // Hand it to the test
    // Teardown code (if needed) goes right here after `use(...)`
  },
});

export { expect } from '@playwright/test';
```

## 4. `tests/orders.spec.ts` (API Setup + UI Verification)

```ts
import { test, expect } from '../fixtures/appFixtures';

test.describe('Orders Flow @smoke', () => {
  test('newly created API order appears on UI dashboard', async ({ page, request, loginPage }) => {
    // 1. FAST SETUP via API: Create test data directly instead of clicking 10 UI screens
    const apiResponse = await request.post('/api/orders', {
      data: { product: 'Mechanical Keyboard', quantity: 1 },
    });
    expect(apiResponse.ok()).toBeTruthy();
    const { orderId } = await apiResponse.json();

    // 2. UI ACTION via Page Object fixture
    await loginPage.goto();
    await loginPage.login('qa@example.com', 'Password123!');

    // 3. UI VERIFICATION using web-first auto-retrying assertions
    await page.goto('/orders');
    const orderRow = page.getByRole('row', { name: new RegExp(orderId) });
    await expect(orderRow).toContainText('Mechanical Keyboard');
  });
});
```

---

# Part 4: API Automation & Network Mocking (`request` & `page.route`)

## API Automation Basics (The Restaurant Waiter Analogy)
- **You (Test):** Sitting at the table.
- **Kitchen (Server / Database):** Where data lives.
- **Waiter (API):** Carries your `request` to the server and brings back the `response`.

| Method | Meaning | Common Success Code |
| :--- | :--- | :--- |
| **`GET`** | Read / Fetch data | **`200`** (OK) |
| **`POST`** | Create new data | **`201`** (Created) |
| **`PUT`** | Update existing data | **`200`** (OK) |
| **`DELETE`** | Remove data | **`204`** (No Content) / **`200`** |

*(Error codes: **`400`** = Bad Request, **`401`** = Unauthorized, **`404`** = Not Found, **`500`** = Server Error)*

### `GET`, `POST`, `PUT`, `DELETE` & Auth Header Examples

```ts
import { test, expect } from '@playwright/test';

// 1. GET — Fetch data
test('GET - Fetch a user', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(data.name).toBe('Leanne Graham');
});

// 2. POST — Create new data
test('POST - Create a new post', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: { title: 'My First API Test', body: 'Learning Playwright API', userId: 1 },
  });
  expect(response.status()).toBe(201);
  const data = await response.json();
  expect(data.title).toBe('My First API Test');
});

// 3. PUT — Update existing data
test('PUT - Update an existing post', async ({ request }) => {
  const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
    data: { title: 'Updated Title', body: 'Updated Content', userId: 1 },
  });
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(data.title).toBe('Updated Title');
});

// 4. DELETE — Remove data
test('DELETE - Delete a post', async ({ request }) => {
  const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
  expect(response.status()).toBe(200);
});

// 5. Headers / Bearer Auth Token
test('GET with Authorization Token', async ({ request }) => {
  const response = await request.get('https://api.example.com/profile', {
    headers: {
      Authorization: 'Bearer my-secret-token-123',
      Accept: 'application/json',
    },
  });
  expect(response.status()).toBe(200);
});
```

## Network Mocking with `page.route()`

```ts
// 1. Return fake data (stubbing)
test('Show a fake 50% discount on screen', async ({ page }) => {
  await page.route('**/api/discount', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ discount: '50%' }),
    });
  });

  await page.goto('https://myapp.com/cart');
  await expect(page.getByText('50%')).toBeVisible();
});

// 2. Simulate 500 Server Crash
test('Show error message when server crashes', async ({ page }) => {
  await page.route('**/api/pay', async (route) => {
    await route.fulfill({ status: 500 });
  });

  await page.goto('https://myapp.com/checkout');
  await page.getByRole('button', { name: 'Pay' }).click();
  await expect(page.getByText('Something went wrong')).toBeVisible();
});
```

---

# Part 5: BDD with Playwright (POM + Cucumber / Gherkin)

- **BDD:** Behavior-Driven Development (writing tests as plain-English user behaviors).
- **Gherkin:** Plain-English syntax (`Feature`, `Scenario`, `Given`, `When`, `Then`, `And`) in `.feature` files.
- **Cucumber:** The translator engine that maps each Gherkin sentence to TypeScript/Playwright Step Definitions.
- **Playwright:** The browser automation engine executing actions inside POM classes.

> **45-Second Interview Answer:**  
> *"To build a Playwright framework with **POM and BDD (Cucumber)**, we separate test scenarios from technical code across 4 layers: (1) **Feature Files** in plain-English Gherkin, (2) **Step Definitions** mapping Gherkin sentences to TypeScript, (3) **Page Object Model** holding locators and business methods, and (4) **Cucumber Hooks (`Before`/`After`)** launching the Playwright browser/context per scenario, capturing failure screenshots, and closing cleanly."*

### Minimal 3-File Example

#### 1. `features/login.feature`
```gherkin
Feature: Login
  Scenario: Valid Login
    Given user is on login page
    When user enters valid credentials
    Then user sees the dashboard
```

#### 2. `steps/loginSteps.ts`
```ts
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { page } from './hooks';

Given('user is on login page', async () => {
  await page.goto('https://www.saucedemo.com/');
});

When('user enters valid credentials', async () => {
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
});

Then('user sees the dashboard', async () => {
  await expect(page).toHaveURL(/inventory.html/);
});
```

#### 3. `support/hooks.ts`
```ts
import { Before, After } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';

export let browser: Browser;
export let page: Page;

Before(async () => {
  browser = await chromium.launch();
  page = await browser.newPage();
});

After(async () => {
  await browser.close();
});
```

---

# Part 6: Git, GitHub Actions CI/CD & GitLab CI/CD

## CI vs. CD in Plain English
- **CI (Continuous Integration):** Integrating code frequently into a shared repo where every push/PR triggers automated builds and tests for **fast feedback**.
- **Continuous Delivery:** Code is automatically tested and ready to deploy, waiting on a manual human approval gate.
- **Continuous Deployment:** Passing code automatically deploys to production/hosting with zero manual intervention (in QA automation, deploying the live Playwright HTML report to GitHub Pages).

## The 5 Moving Parts of CI/CD

| Component | Technical Name | Example | Role |
| :--- | :--- | :--- | :--- |
| **1. Source Code** | SCM / Git | GitHub | Stores test scripts & app code |
| **2. Trigger** | Webhook / Event | Push, PR, `workflow_dispatch`, Cron | Starts the pipeline automatically |
| **3. Runner** | Agent / Machine | `ubuntu-latest` VM | Temporary cloud machine executing steps |
| **4. Pipeline** | Workflow / Jobs | `.github/workflows/playwright.yml` | Step-by-step CI + CD instructions |
| **5. Live Hosting** | CD Environment | GitHub Pages | Live dashboard hosting HTML reports |

## Production GitHub Actions Workflow (`.github/workflows/playwright.yml`)

```yaml
name: CI/CD Pipeline - Playwright Tests & Report Deployment

on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]
  workflow_dispatch: # Manual trigger from GitHub UI

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: 'pages'
  cancel-in-progress: false

jobs:
  # 1. CI STAGE: Run Playwright Tests
  test:
    name: CI - Run Playwright Tests
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
      - name: 1. Checkout code
        uses: actions/checkout@v4

      - name: 2. Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: lts/*
          cache: 'npm'

      - name: 3. Install dependencies
        run: npm ci

      - name: 4. Install Playwright Browsers and OS dependencies
        run: npx playwright install --with-deps

      - name: 5. Run Playwright tests
        run: npx playwright test

      - name: 6. Upload HTML Test Report as Artifact
        uses: actions/upload-artifact@v4
        if: ${{ !cancelled() }}
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30

      - name: 7. Prepare Test Report for Deployment (Pages)
        uses: actions/upload-pages-artifact@v3
        if: ${{ !cancelled() }}
        with:
          path: playwright-report/

  # 2. CD STAGE: Deploy Test Report to GitHub Pages
  deploy:
    name: CD - Deploy Report to GitHub Pages
    needs: test # Waits for CI stage to finish
    if: ${{ !cancelled() && github.ref == 'refs/heads/main' }}
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy Report to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

## GitLab CI/CD Equivalent (`.gitlab-ci.yml`)

```yaml
stages:
  - test

playwright_tests:
  stage: test
  image: mcr.microsoft.com/playwright:v1.50.0-noble
  script:
    - npm ci
    - npx playwright test
  artifacts:
    when: always
    paths:
      - playwright-report/
```

## Git Branching & PR/MR Workflow

- **Git** (on your laptop): Saves (`git commit`) and uploads (`git push`) changes.
- **GitHub / GitLab** (cloud): Hosts code and Pull Requests / Merge Requests.
- **GitHub Actions / GitLab CI** (automation): Wakes up after push/PR to run tests and publish reports.

```powershell
git checkout main
git pull
git checkout -b feature/login-test
git status
git add .
git commit -m "feat: add login test"
git push -u origin feature/login-test
# After review comments: fix, commit, git push (auto-updates PR & re-runs CI)
# After merge:
git checkout main
git pull
git branch -d feature/login-test
```

## Top CI/CD Interview Questions

1. **`npm install` vs. `npm ci`:** `npm ci` deletes `node_modules` and installs exact locked versions from `package-lock.json` without modifying it—faster and deterministic for CI.
2. **Why `npx playwright install --with-deps`?** Headless browsers on Linux need OS-level shared libraries (GTK, NSS, fonts, graphics). `--with-deps` installs them alongside browser binaries.
3. **How do jobs connect in GitHub Actions?** Using `needs: test` on the `deploy` job so CD waits for CI, plus `if: ${{ !cancelled() && github.ref == 'refs/heads/main' }}` so reports publish even when tests fail (for visibility) on `main`.
4. **How do you protect secrets in CI/CD?** Store in GitHub Encrypted Secrets / Vault and read via `process.env.PASSWORD` (mapped with `${{ secrets.MY_PASSWORD }}`).
5. **Smoke vs. Regression strategy:** Run `@smoke` (2–5 min) on every PR/push; run full multi-browser Regression nightly via Cron (`schedule:`).
6. **How do you speed up CI execution?** Use worker parallelism in `playwright.config.ts` and **Matrix Sharding** (`--shard=1/4` .. `4/4`) across multiple cloud runners.
7. **What is your process when CI fails?** (1) Check HTML report / Trace Viewer artifact, (2) Reproduce locally with `--ui` or `--headed`, (3) Classify root cause as **app bug**, **locator/script update**, or **environment issue**.

---

# Part 7: Tricky Real-World Scenario Questions (20 Q&As)

### Scenario 1: Flaky Tests in CI
**Q1. A test passes locally every time, but fails randomly in CI. How do you debug and fix it?**  
**A:** (1) Download and inspect the **Trace Viewer** `.zip` (`trace: 'on-first-retry'`) for DOM snapshots, network errors, and console logs; (2) Replace timing assumptions with web-first assertions or `waitForResponse`; (3) Ensure **test isolation** (unique test data per parallel worker); (4) Account for headless Linux CPU/viewport/timezone differences.

### Scenario 2: Dynamic Web Tables
**Q2. How do you find a specific row in a dynamic HTML table and click "Delete" only in that row?**  
**A:** Filter the row by unique text and chain the button locator inside it:
```ts
const targetRow = page.getByRole('row').filter({ hasText: 'alice@example.com' });
await targetRow.getByRole('button', { name: 'Delete' }).click();
```

### Scenario 3: Testing Two Users at Once
**Q3. How do you test a flow where User A approves a request and User B sees it live?**  
**A:** Open two isolated `BrowserContext`s using the `browser` fixture:
```ts
test('admin approval reflects for customer', async ({ browser }) => {
  const adminContext = await browser.newContext({ storageState: 'admin.json' });
  const userContext = await browser.newContext({ storageState: 'user.json' });

  const adminPage = await adminContext.newPage();
  const userPage = await userContext.newPage();

  await adminPage.goto('/approvals');
  await adminPage.getByRole('button', { name: 'Approve' }).click();

  await userPage.goto('/status');
  await expect(userPage.getByText('Approved')).toBeVisible();

  await adminContext.close();
  await userContext.close();
});
```

### Scenario 4: Shadow DOM & Dynamic IDs
**Q4. Your app uses Shadow DOM and auto-generated IDs like `#btn-94821`. How do you handle them?**  
**A:** Never target auto-generated IDs—use `getByRole()`, `getByLabel()`, `getByText()`, or `getByTestId()`. Playwright locators **pierce open Shadow DOM automatically** without extra code.

### Scenario 5: Mocking Slow APIs or `500` Server Errors
**Q5. How do you test how the UI handles a backend `500` error?**  
**A:** Intercept and fulfill with `page.route()`:
```ts
await page.route('**/api/profile', async (route) => {
  await route.fulfill({
    status: 500,
    contentType: 'application/json',
    body: JSON.stringify({ error: 'Server crashed' }),
  });
});
```

### Scenario 6: Captcha, 2FA, or OTP in Automation
**Q6. How do you handle Captcha or OTP/2FA login?**  
**A:** Never bypass production Captchas. In QA/staging environments: (1) disable Captcha or use a test-key bypass via feature flags, (2) use a fixed test OTP or email/SMS test API (e.g., Mailosaur), or (3) inject an authenticated session via API (`storageState`).

### Scenario 7: Tagging & Running Selective Tests
**Q7. How do you run only Smoke tests out of 500 tests in CI?**  
**A:** Tag tests with `{ tag: '@smoke' }` and run `npx playwright test --grep @smoke` (or exclude with `--grep-invert @slow`).

### Scenario 8: Test Data Cleanup on Failure
**Q8. If a test fails halfway through, how do you guarantee leftover test data is deleted?**  
**A:** Put cleanup after `await use(...)` inside a **custom fixture** (or `afterEach`), because Playwright always runs fixture teardown even on test failure:
```ts
orderId: async ({ request }, use) => {
  const res = await request.post('/api/orders', { data: { item: 'Book' } });
  const { id } = await res.json();
  await use(id);
  await request.delete(`/api/orders/${id}`);
}
```

### Scenario 9: Race Condition Between Clicking & Waiting for an API
**Q9. Why does putting `waitForResponse` *after* `click()` sometimes fail?**  
**A:** If the API replies before Playwright reaches `waitForResponse`, the event is missed. Start the promise **before** clicking:
```ts
const responsePromise = page.waitForResponse(
  (res) => res.url().includes('/api/save') && res.request().method() === 'POST'
);
await page.getByRole('button', { name: 'Submit' }).click();
const response = await responsePromise;
expect(response.status()).toBe(200);
```

### Scenario 10: Mocking GraphQL (Single Endpoint)
**Q10. How do you mock only ONE GraphQL operation when all requests go to `/graphql`?**  
**A:** Check `route.request().postDataJSON().operationName`:
```ts
await page.route('**/graphql', async (route) => {
  const body = route.request().postDataJSON();
  if (body?.operationName === 'GetUserProfile') {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ data: { user: { name: 'Mocked Alice' } } }),
    });
  } else {
    await route.continue();
  }
});
```

### Scenario 11: `storageState` Doesn't Save `sessionStorage`
**Q11. You loaded `storageState('auth.json')`, yet the app still asks to log in. Why?**  
**A:** `storageState()` saves **cookies** and **`localStorage`**, **not** **`sessionStorage`**. Inject `sessionStorage` values via `page.addInitScript()` before `page.goto()`:
```ts
await page.addInitScript((token) => {
  window.sessionStorage.setItem('authToken', token);
}, savedToken);
```

### Scenario 12: File Upload Without a Visible `<input type="file">`
**Q12. Clicking "Upload Avatar" opens a JS-triggered file picker with no visible file input. How do you upload?**  
**A:** Listen for `'filechooser'` before clicking:
```ts
const fileChooserPromise = page.waitForEvent('filechooser');
await page.getByRole('button', { name: 'Upload Avatar' }).click();
const fileChooser = await fileChooserPromise;
await fileChooser.setFiles('fixtures/avatar.png');
```

### Scenario 13: Element Covered by Sticky Header, Toast, or Spinner
**Q13. Your test times out with `"element intercepts pointer events"`. How do you fix it?**  
**A:** Wait for the blocking spinner/overlay/toast to hide first (`await expect(spinner).toBeHidden()`). Avoid `click({ force: true })` unless strictly intentional, as it bypasses actionability checks and can mask real UI bugs.

### Scenario 14: Infinite Scroll or Virtualized Lists
**Q14. How do you find item #150 in a virtualized list that renders rows only as you scroll?**  
**A:** Scroll in a bounded loop until visible:
```ts
const targetItem = page.getByText('Order #150');
for (let i = 0; i < 20; i++) {
  if (await targetItem.isVisible()) break;
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(200);
}
await expect(targetItem).toBeVisible();
```

### Scenario 15: Visual Regression Tests Failing in CI
**Q15. `toHaveScreenshot()` passes locally on macOS/Windows, but fails in Linux CI. Why?**  
**A:** Font/anti-aliasing differences across OSes and dynamic UI regions. Generate baselines inside the **same Linux Docker image** CI uses, and mask dynamic areas + disable animations:
```ts
await expect(page).toHaveScreenshot('dashboard.png', {
  mask: [page.getByTestId('live-clock')],
  animations: 'disabled',
  maxDiffPixelRatio: 0.01,
});
```

### Scenario 16: Multi-Role Setup Once Per Run (`dependencies`)
**Q16. How do you log in ONCE as Admin and ONCE as Customer before 100 tests run?**  
**A:** Configure a `setup` project in `playwright.config.ts` (`auth.setup.ts` saving `admin.json` and `user.json`) and set `dependencies: ['setup']` on your test projects with the matching `storageState`.

### Scenario 17: Dependent Steps / Serial Mode (And Its Trap)
**Q17. How do you run dependent tests in order (Create -> Edit -> Delete)?**  
**A:** Use `test.describe.configure({ mode: 'serial' })`. **Trap:** If Test 1 fails, Test 2 and Test 3 are skipped (and retries re-run from Test 1). Prefer independent tests whenever possible.

### Scenario 18: Clipboard, Geolocation, and Offline Mode
**Q18. How do you test Clipboard copy, Geolocation, or Offline mode?**  
**A:**
```ts
// Clipboard (requires context permissions: ['clipboard-read', 'clipboard-write'])
const copied = await page.evaluate(() => navigator.clipboard.readText());

// Geolocation
await context.grantPermissions(['geolocation']);
await context.setGeolocation({ latitude: 37.7749, longitude: -122.4194 });

// Offline mode
await context.setOffline(true);
await page.getByRole('button', { name: 'Sync' }).click();
await expect(page.getByText('You are offline')).toBeVisible();
```

### Scenario 19: `toBeHidden()` vs `toHaveCount(0)`
**Q19. What is the difference between `toBeHidden()` and `toHaveCount(0)`?**  
**A:** `toBeHidden()` passes whether the element is absent from the DOM OR CSS-hidden (`display: none` / `visibility: hidden`). `toHaveCount(0)` passes **only** when zero matching elements exist in the DOM.

### Scenario 20: Custom Polling for Async Jobs (`expect.poll()`)
**Q20. A background job takes 2–15s to change API status from `PENDING` to `READY`. How do you wait cleanly?**  
**A:** Use `expect.poll()`:
```ts
await expect.poll(async () => {
  const res = await request.get(`/api/exports/${jobId}`);
  const data = await res.json();
  return data.status;
}, {
  message: 'Wait for export job to finish',
  timeout: 20_000,
  intervals: [1_000, 2_000],
}).toBe('READY');
```

---

# Part 8: CLI Commands Quick Cheat Sheet

| Task | Command |
| :--- | :--- |
| Run all tests | `npx playwright test` |
| Run one file | `npx playwright test "tests/login.spec.ts"` |
| Run one test by title | `npx playwright test -g "Exercise 3"` |
| Run tests by tag | `npx playwright test --grep @smoke` |
| Run with visible browser | `npx playwright test --headed` |
| Open Interactive UI Mode | `npx playwright test --ui` |
| Step-by-step Debugger | `npx playwright test --debug` |
| Run on specific project/browser | `npx playwright test --project=chromium` |
| Run parallel workers / shard | `npx playwright test --workers=4 --shard=1/4` |
| Record test (Codegen) | `npx playwright codegen https://www.saucedemo.com/` |
| View HTML Report | `npx playwright show-report` |
| View Trace file | `npx playwright show-trace test-results/.../trace.zip` |
