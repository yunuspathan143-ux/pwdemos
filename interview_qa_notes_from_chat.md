# 📝 Playwright Interview Q&A Notes (All Chat Questions)

> A quick, beginner-friendly revision sheet containing every question and answer we discussed in chat, written in simple language with examples and interview-ready answers.

---

## 1. Difference Between `Browser`, `Context`, and `Page` (and How to Close a Tab)

### Simple Analogy (Google Chrome):
* **`Browser`**: The Chrome application itself (Chromium, Firefox, WebKit).
* **`Context` (`BrowserContext`)**: An **Incognito Window** inside Chrome. Has its own login, cookies, and cache.
* **`Page`**: A single **Tab** inside that window.

```typescript
test('Two users logged in at the same time', async ({ browser }) => {
  // User 1 (Admin) - Incognito Window 1
  const adminWindow = await browser.newContext();
  const adminTab = await adminWindow.newPage();
  await adminTab.goto('https://myapp.com/login');

  // User 2 (Customer) - Incognito Window 2
  const customerWindow = await browser.newContext();
  const customerTab = await customerWindow.newPage();
  await customerTab.goto('https://myapp.com/login');

  // Close ONLY User 2's tab (Page):
  await customerTab.close();

  // OR close User 2's entire Incognito window (Context + all its tabs & cookies):
  // await customerWindow.close();
});
```

> **Interview Answer:** *"In Playwright, `Browser` is the browser instance, `BrowserContext` is an isolated incognito-like session with its own cookies and storage, and `Page` is a single tab inside that context. Contexts let us run tests in isolation or test multiple users simultaneously without launching multiple browsers."*

---

## 2. Difference Between `.fill()` and `.pressSequentially()`

| Feature | `.fill()` | `.pressSequentially()` |
| :--- | :--- | :--- |
| **Analogy** | Copy & Paste | Typing on a keyboard letter-by-letter |
| **Speed** | Fast (instant) | Slower (types one character at a time) |
| **Clears old text first?** | **Yes** | **No** |
| **Fires keyboard events?** | No | **Yes** (`keydown`, `keyup` for each key) |
| **When to use?** | Normal forms (95% of cases) | Autocomplete search bars, OTP inputs |

```typescript
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Search city').pressSequentially('Mumbai', { delay: 100 });
```

---

## 3. What is Shadow DOM? (And How Playwright Handles It)

* **Shadow DOM** is a hidden, isolated mini-DOM tree (`#shadow-root`) attached inside an HTML element so a widget's styles and HTML stay separate from the main webpage.
* **Selenium:** Fails to find elements inside Shadow DOM directly; requires extra JavaScript (`getShadowRoot()`).
* **Playwright:** **Automatically pierces open Shadow DOMs!** Standard locators work with zero extra code:

```typescript
// Works automatically even if the button is inside #shadow-root (open)
await page.getByRole('button', { name: 'Play' }).click();
```

---

## 4. How to Use `waitForTimeout()` (and Why to Avoid It)

`waitForTimeout` pauses execution for a fixed number of **milliseconds** (`1000` ms = 1 second), similar to `Thread.sleep()`.

```typescript
// Pause for 3 seconds (only use temporarily for local debugging!)
await page.waitForTimeout(3000);
```

### Why NOT to use it in real tests:
It always wastes the full wait time even if the page is ready early, and still fails if the network is slightly slower.

### What to use instead:
```typescript
// 1. Web-First Assertion (auto-waits until visible)
await expect(page.getByText('Success')).toBeVisible({ timeout: 10000 });

// 2. Wait for URL or API response
await page.waitForURL('**/dashboard');
await page.waitForResponse(res => res.url().includes('/api/login'));
```

---

## 5. Line-by-Line Explanation of a `POST` API Request

```typescript
test('POST - Create a new post', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'My First API Test',
      body: 'Learning Playwright API',
      userId: 1
    }
  });

  expect(response.status()).toBe(201);
});
```

* `test('POST - Create a new post', async ({ request }) => {` → Starts a test and gives us Playwright's built-in API tool (`request`).
* `const response = await request.post('...', {` → Sends a `POST` request (to create data) and saves the server's reply in `response`.
* `data: { ... }` → The Request Body (payload) sent to the server (`title`, `body`, `userId`).
* `expect(response.status()).toBe(201);` → Verifies status `201` (Created).

---

## 6. `page.url()` vs `await page.title()` & Partial Text Assertions

* **`page.url()`** does **NOT** need `await` (Playwright already knows the current URL synchronously).
* **`await page.title()`** **DOES** need `await` (Playwright asks the browser page for its title asynchronously).
* **Partial text check:**
  * `page.getByText('Sorry, this user has been locked out.')` matches **partial text** by default.
  * `toHaveText('...')` checks **exact** full text, while `toContainText('...')` checks **partial** text.

---

## 7. What is WebKit and Which Browsers Use It?

* **WebKit** is the open-source browser engine created by **Apple** that powers **Safari** (on Mac, iPhone, iPad) and **all browsers on iOS**.
* **Chromium** powers Chrome, Edge, Brave, Opera.
* **Firefox** uses the Gecko engine.
* **Why Playwright uses `webkit`:** Safari only installs on macOS, so Playwright includes WebKit directly to let us test Safari compatibility on Windows laptops and Linux CI servers.

---

## 8. Playwright Basic CLI Commands

| Task | Command |
| :--- | :--- |
| Run all tests | `npx playwright test` |
| Run one file (with spaces) | `npx playwright test "tests/interview-scripts/123Interview Practice.spec.ts"` |
| Run one test by name | `npx playwright test -g "Exercise 3"` |
| Run tests by tag | `npx playwright test --grep @smoke` |
| Run in visible browser | `npx playwright test --headed` |
| Open Interactive UI Mode | `npx playwright test --ui` |
| Step-by-step Debugger | `npx playwright test --debug` |
| Run on specific browser | `npx playwright test --project=chromium` |
| Record test (Codegen) | `npx playwright codegen https://www.saucedemo.com/` |
| View HTML Report | `npx playwright show-report` |
| View Trace file | `npx playwright show-trace test-results/.../trace.zip` |

---

## 9. How a Framework Supports Multiple Apps Without Copy-Paste

1. **Multiple `projects` in `playwright.config.ts`:** Give each app its own `name`, `testDir`, `baseURL`, and `storageState`, then run with `--project=admin-app` or `--project=customer-app`.
2. **Shared Core Layer:** Keep `BasePage`, common UI components (`Header`, `Modal`), API helpers, and custom fixtures in shared `common/` and `utils/` folders.
3. **App Subfolders:** Only app-specific Page Objects and tests go into separate subfolders (`pages/customer-app/`, `pages/admin-app/`).
4. **Environment Files (`.env`):** Store URLs and credentials outside code and use relative paths (`page.goto('/login')`).

---

## 10. How to Build a Framework Using POM + BDD (Cucumber / Gherkin)

> **45-Second Interview Answer:**  
> *"To build a Playwright framework with **POM and BDD (Cucumber)**, we separate test scenarios from technical code across 4 layers:*
> 1. **Feature Files (`features/*.feature`):** Business-readable scenarios written in plain English using Gherkin (`Given`, `When`, `Then`).
> 2. **Step Definitions (`steps/*.ts`):** Maps each Gherkin sentence to TypeScript code.
> 3. **Page Object Model (`pages/*.ts`):** Step definitions never contain raw locators—they call clean reusable methods from our POM classes (like `loginPage.login()`).
> 4. **Hooks & World (`support/`):** Cucumber `Before` and `After` hooks launch the Playwright browser/context before each scenario, capture screenshots on failure, and close it cleanly afterward."*

---

## 11. Git, PR & CI Failure Quick Recap

* **`git add .`** → Adds all changed files to the staging cart.
* **`git commit -m "..."`** → Saves a snapshot locally.
* **`git push`** → Uploads commits to your current branch on GitHub (automatically updates any open PR for that branch and re-runs CI!).
* **When CI fails:**
  1. Inspect the Playwright HTML report / Trace Viewer to check if it's an **app bug** or a **script issue**.
  2. If it's an **app bug**, log a defect with the trace/screenshot attached.
  3. If it's a **script issue**, fix locally, test, and push to the branch (or open a new hotfix branch off `main` if the broken code was already merged).
