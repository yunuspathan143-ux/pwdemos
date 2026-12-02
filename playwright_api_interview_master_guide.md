# 🎯 Playwright & API Automation Master Interview Guide (Beginner-Friendly)

> A super simple, easy-to-read interview guide for QA Automation Engineers. Every code example is broken into small steps with plain-English comments so any beginner can understand and explain it in an interview!

---

## 📑 Table of Contents
1. **Playwright Basics (Browser, Context, Page)**
2. **In-Built Locators & Basic Actions (Click, Type, Select)**
3. **Assertions (How to Verify Results)**
4. **API Automation in Playwright (GET, POST, PUT, DELETE)**
5. **Network Mocking (`page.route` — Fake API Responses)**
6. **Top 7 Real-World Scenarios (Tabs, iFrames, Alerts, Files)**
7. **Top 20 Interview Questions & Simple Golden Answers**

---

# 🏛️ Part 1: Playwright Basics (How It Works)

### 1. Why is Playwright faster than Selenium?
* **Selenium:** Sends commands one by one like sending separate text messages and waiting for a reply each time.
* **Playwright:** Opens one fast live phone call (**WebSocket**) directly with the browser. Commands happen instantly without delay.

### 2. What are `Browser`, `Context`, and `Page`?
Think of Google Chrome on your laptop:
* **`Browser`**: The Chrome application itself.
* **`Context`**: An **Incognito Window** inside Chrome (has its own login/cookies).
* **`Page`**: A single **Tab** inside that window.

```typescript
// Simple example of opening 2 separate users at the same time:
test('Two users logged in at the same time', async ({ browser }) => {
  // 1. Create Incognito Window 1 (for Admin)
  const adminWindow = await browser.newContext();
  const adminTab = await adminWindow.newPage();
  await adminTab.goto('https://myapp.com/login');

  // 2. Create Incognito Window 2 (for Customer)
  const customerWindow = await browser.newContext();
  const customerTab = await customerWindow.newPage();
  await customerTab.goto('https://myapp.com/login');
});
```

---

# 🔍 Part 2: In-Built Locators & Basic Actions

Playwright has **7 in-built locators** that find elements the same way a human user sees them on the screen.

### The 7 In-Built Locators:

| Locator | When to Use | Simple Example |
| :--- | :--- | :--- |
| **`getByRole()`** | Buttons, links, headings, checkboxes | `page.getByRole('button', { name: 'Login' })` |
| **`getByText()`** | Any visible text on the screen | `page.getByText('Welcome back')` |
| **`getByPlaceholder()`** | Input boxes with grey hint text inside | `page.getByPlaceholder('Username')` |
| **`getByLabel()`** | Input boxes with a `<label>` above/next to it | `page.getByLabel('Email')` |
| **`getByTestId()`** | Special QA attribute `data-testid="..."` | `page.getByTestId('cart-icon')` |
| **`getByAltText()`** | Images using their `alt="..."` text | `page.getByAltText('Company Logo')` |
| **`getByTitle()`** | Elements with a `title="..."` tooltip | `page.getByTitle('Close')` |

---

### Basic Actions (With Simple Comments):

```typescript
import { test } from '@playwright/test';

test('Basic Playwright actions', async ({ page }) => {
  // 1. Open a website
  await page.goto('https://www.saucedemo.com/');

  // 2. Type text into an input box (clears old text first)
  await page.getByPlaceholder('Username').fill('standard_user');

  // 3. Type text slowly letter-by-letter (good for search bars)
  await page.getByPlaceholder('Password').pressSequentially('secret_sauce');

  // 4. Click a button
  await page.getByRole('button', { name: 'Login' }).click();

  // 5. Double-click a button
  await page.getByRole('button', { name: 'Edit' }).dblclick();

  // 6. Check and Uncheck a checkbox
  await page.getByLabel('I agree').check();
  await page.getByLabel('I agree').uncheck();

  // 7. Select an option from a <select> dropdown
  await page.locator('#country').selectOption('India');

  // 8. Press a keyboard key (like Enter)
  await page.keyboard.press('Enter');

  // 9. Hover mouse over a menu
  await page.getByText('Profile').hover();
});
```

---

# ✅ Part 3: Assertions (How to Check Results)

Playwright assertions **wait automatically** (up to 5 seconds) for the condition to become true. You don't need `Thread.sleep()`!

```typescript
import { test, expect } from '@playwright/test';

test('Simple assertions example', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // 1. Check page URL and Title
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page).toHaveTitle('Swag Labs');

  // 2. Check an element is visible on screen
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

  // 3. Check an element is NOT visible (hidden)
  await expect(page.getByText('Error')).not.toBeVisible();

  // 4. Check exact text
  await expect(page.locator('.title')).toHaveText('Products');

  // 5. Check partial text (contains)
  await expect(page.locator('.error')).toContainText('locked out');

  // 6. Check an input box has a specific value typed inside
  await expect(page.getByPlaceholder('Username')).toHaveValue('standard_user');

  // 7. Check a button is enabled or disabled
  await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
});
```

---

# 🌐 Part 4: API Automation in Playwright (Beginner-Friendly!)

Playwright is **NOT just for UI**! It has a built-in API tool called the **`request` fixture** (just like `page` is for UI, `request` is for API). You don't need Postman, Axios, or RestAssured!

### 🍽️ Real-Life Analogy: The Restaurant Waiter
* **You (Test):** Sitting at the table.
* **Kitchen (Server / Database):** Where all the data is stored.
* **The Waiter (API):** Takes your order (`request`) to the kitchen and brings back your food (`response`).

### 4 Basic API Actions (CRUD) & Status Codes:
| Method | Meaning in Plain English | Common Success Code |
| :--- | :--- | :--- |
| **`GET`** | **Read / Fetch** data (like viewing a menu) | **`200`** (OK) |
| **`POST`** | **Create** new data (like placing a new order) | **`201`** (Created) |
| **`PUT`** | **Update** existing data (like changing your order) | **`200`** (OK) |
| **`DELETE`** | **Remove** data (like cancelling an order) | **`204`** (No Content) / **`200`** |

*(Other common codes: **`400`** = Wrong data sent, **`401`** = Not Logged In, **`404`** = Not Found, **`500`** = Server Crashed)*

---

### 1. `GET` Request — Fetch Data (Simplest Example!)

```typescript
import { test, expect } from '@playwright/test';

test('GET - Fetch a user', async ({ request }) => {
  // 1. Send a GET request to the API URL
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

  // 2. Check that the status code is 200 (Success)
  expect(response.status()).toBe(200);

  // 3. Read the JSON data returned by the API
  const data = await response.json();
  console.log(data); // Prints the user's details

  // 4. Verify the user's name in the response
  expect(data.name).toBe('Leanne Graham');
});
```

---

### 2. `POST` Request — Create New Data

```typescript
test('POST - Create a new post', async ({ request }) => {
  // 1. Send a POST request with the data you want to create
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'My First API Test',
      body: 'Learning Playwright API',
      userId: 1
    }
  });

  // 2. Check status code is 201 (Created)
  expect(response.status()).toBe(201);

  // 3. Read the response and check our title was saved
  const data = await response.json();
  expect(data.title).toBe('My First API Test');
});
```

---

### 3. `PUT` Request — Update Existing Data

```typescript
test('PUT - Update an existing post', async ({ request }) => {
  // 1. Send a PUT request with updated data to post #1
  const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
    data: {
      title: 'Updated Title',
      body: 'Updated Content',
      userId: 1
    }
  });

  // 2. Check status code is 200 (OK)
  expect(response.status()).toBe(200);

  // 3. Verify the title is updated
  const data = await response.json();
  expect(data.title).toBe('Updated Title');
});
```

---

### 4. `DELETE` Request — Remove Data

```typescript
test('DELETE - Delete a post', async ({ request }) => {
  // 1. Send a DELETE request for post #1
  const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');

  // 2. Check status code is 200 (or 204 depending on the API)
  expect(response.status()).toBe(200);
});
```

---

### 5. Sending Headers or an Auth Token (Very Common in Interviews!)

```typescript
test('GET with Authorization Token', async ({ request }) => {
  // Pass headers (like login token) inside the options object
  const response = await request.get('https://api.example.com/profile', {
    headers: {
      'Authorization': 'Bearer my-secret-token-123',
      'Accept': 'application/json'
    }
  });

  expect(response.status()).toBe(200);
});
```

---

### 6. Hybrid Testing: Create Data via API ➡️ Check it in UI 🚀

> 💡 **Interview Question:** *"How do you save time by combining API and UI in Playwright?"*  
> Instead of filling out 10 UI forms to create a user or order, create it via **API in 1 second**, then open the **UI** to check it appears!

```typescript
test('Create order via API and check on website', async ({ request, page }) => {
  // Step 1: Create an order quickly using API
  const response = await request.post('https://myapp.com/api/orders', {
    data: { item: 'Laptop', price: 500 }
  });
  const order = await response.json();

  // Step 2: Open the website UI and check the order is visible
  await page.goto('https://myapp.com/orders');
  await expect(page.getByText(order.item)).toBeVisible();
});
```

---

# 🚦 Part 5: Network Mocking (`page.route`) — Simple Examples

Sometimes the real server is broken or not ready yet. Playwright lets you **fake (mock)** the server's reply!

### 1. Return Fake Data to the Page
```typescript
test('Show a fake 50% discount on screen', async ({ page }) => {
  // 1. Tell Playwright: "If page calls /api/discount, send this fake reply!"
  await page.route('**/api/discount', async (route) => {
    await route.fulfill({
      status: 200,
      body: JSON.stringify({ discount: '50%' })
    });
  });

  // 2. Open the page and verify our fake discount shows up
  await page.goto('https://myapp.com/cart');
  await expect(page.getByText('50%')).toBeVisible();
});
```

### 2. Test What Happens When Server Crashes (500 Error)
```typescript
test('Show error message when server crashes', async ({ page }) => {
  // 1. Fake a 500 Server Error for payment API
  await page.route('**/api/pay', async (route) => {
    await route.fulfill({ status: 500 });
  });

  // 2. Click Pay and verify the user sees a friendly error message
  await page.goto('https://myapp.com/checkout');
  await page.getByRole('button', { name: 'Pay' }).click();
  await expect(page.getByText('Something went wrong')).toBeVisible();
});
```

---

# 🧩 Part 6: Top 7 Real-World Scenarios (Simple Code!)

### Scenario 1: Multiple Tabs / New Window
```typescript
test('Handle a link that opens a new tab', async ({ page, context }) => {
  await page.goto('https://myapp.com');

  // 1. Wait for the new tab AND click the link at the same time
  const [newTab] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Help' }).click()
  ]);

  // 2. Now do actions on the new tab!
  await expect(newTab).toHaveTitle('Help Center');
  await newTab.close(); // Close new tab when done
});
```

---

### Scenario 2: iFrames (A Webpage Inside Another Webpage)
```typescript
test('Type inside an iframe', async ({ page }) => {
  await page.goto('https://myapp.com/payment');

  // 1. First grab the iframe
  const frame = page.frameLocator('#card-iframe');

  // 2. Now type/click inside the iframe just like normal!
  await frame.getByPlaceholder('Card Number').fill('4111222233334444');
  await frame.getByRole('button', { name: 'Pay' }).click();
});
```

---

### Scenario 3: Shadow DOM
Playwright handles Shadow DOM **automatically**! You don't need any special code.
```typescript
// Works automatically even if the button is inside a Shadow DOM!
await page.getByRole('button', { name: 'Click Me' }).click();
```

---

### Scenario 4: JavaScript Alert / Confirm Popup
```typescript
test('Click OK on an alert popup', async ({ page }) => {
  // 1. Tell Playwright BEFORE clicking: "When popup appears, click OK!"
  page.on('dialog', async (dialog) => {
    console.log(dialog.message()); // Print popup text
    await dialog.accept();         // Click OK (use dialog.dismiss() for Cancel)
  });

  // 2. Now click the button that triggers the popup
  await page.getByRole('button', { name: 'Delete' }).click();
});
```

---

### Scenario 5: Upload & Download a File
```typescript
test('Upload and download files', async ({ page }) => {
  // 1. UPLOAD: Pass the file path directly to the file input
  await page.locator('input[type="file"]').setInputFiles('resume.pdf');

  // 2. DOWNLOAD: Wait for download AND click download button together
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download Report' }).click()
  ]);

  // Save the downloaded file into a folder
  await download.saveAs('./downloads/report.pdf');
});
```

---

### Scenario 6: Dynamic Table (Click Button in a Specific Row)
```typescript
test('Click Delete button for John Doe in a table', async ({ page }) => {
  // 1. Find the table row ('tr') that contains 'John Doe'
  const johnRow = page.locator('tr').filter({ hasText: 'John Doe' });

  // 2. Click the 'Delete' button ONLY inside John's row
  await johnRow.getByRole('button', { name: 'Delete' }).click();
});
```

---

### Scenario 7: Save Login Session (`storageState`) so You Don't Login Every Time
```typescript
// STEP 1: Login once and save cookies to 'auth.json'
test('Save login session', async ({ page }) => {
  await page.goto('https://myapp.com/login');
  await page.getByPlaceholder('Username').fill('admin');
  await page.getByPlaceholder('Password').fill('1234');
  await page.getByRole('button', { name: 'Login' }).click();

  // Save login state to a file
  await page.context().storageState({ path: 'auth.json' });
});

// STEP 2: In other test files, load 'auth.json' to start ALREADY logged in!
test.use({ storageState: 'auth.json' });

test('Open dashboard already logged in', async ({ page }) => {
  await page.goto('https://myapp.com/dashboard');
  await expect(page.getByText('Welcome')).toBeVisible();
});
```

---

# 🎤 Part 7: Top 20 Interview Questions & Simple Golden Answers

### Q1: What makes Playwright faster than Selenium?
> *"Playwright uses a single fast WebSocket connection to talk directly to the browser, instead of sending slow separate HTTP requests like Selenium. Also, Playwright can open isolated incognito `BrowserContexts` in milliseconds instead of launching a whole new browser."*

### Q2: How does auto-waiting work in Playwright?
> *"Before clicking or typing, Playwright automatically checks 5 things: Is the element in the DOM? Is it visible? Is it stable (not moving)? Is it enabled? Can it receive clicks? If not, Playwright automatically waits until it is ready."*

### Q3: What is the difference between `fill()` and `pressSequentially()`?
> *" `fill()` clears the box and pastes the whole text at once (very fast). `pressSequentially()` types one letter at a time like a human, which is useful for autocomplete search boxes."*

### Q4: How do you do API testing in Playwright?
> *"Playwright has a built-in `request` fixture. We can call `request.get()`, `request.post()`, `request.put()`, and `request.delete()` directly inside our tests without needing Postman or external libraries."*

### Q5: What is `page.route()` used for?
> *" `page.route()` intercepts network calls. We use it to send fake (mock) API responses, test 500 server error screens, or block heavy images to make tests run faster."*

### Q6: How do you handle iframes in Playwright?
> *"We use `page.frameLocator('#frame-id')` to target the iframe, and then call normal locators like `getByRole()` or `fill()` on it."*

### Q7: How do you handle multiple tabs or new windows?
> *"We use `context.waitForEvent('page')` inside `Promise.all()` along with the click that opens the new tab. That gives us the `newTab` page object to work with."*

### Q8: What are Web-First Assertions?
> *"Web-First assertions like `await expect(locator).toBeVisible()` automatically retry and wait until the element appears or the timeout expires. Regular assertions check only once and fail immediately."*

### Q9: How do you upload a file in Playwright?
> *"We use `page.locator('input[type="file"]').setInputFiles('path/to/file.pdf')`."*

### Q10: How do you click a button in a specific row of a dynamic table?
> *"We filter the row using `.filter({ hasText: 'John Doe' })` and then find the button inside that row: `page.locator('tr').filter({ hasText: 'John Doe' }).getByRole('button', { name: 'Delete' }).click()`."*

### Q11: How do you run tests in parallel?
> *"Playwright runs tests in parallel using worker processes. We set `fullyParallel: true` and `workers: 4` in `playwright.config.ts` (or `--workers=4` in the terminal)."*

### Q12: How do you run only one test or skip a test?
> *"Use `test.only(...)` to run just one test, and `test.skip(...)` to skip a test. To run by tag from terminal, use `npx playwright test --grep @smoke`."*

### Q13: What is the difference between `locator` and `elementHandle`?
> *"An `elementHandle` points to an old snapshot of an element and can break if the page updates. A `locator` is smart — it re-finds the element fresh every time and auto-waits before acting."*

### Q14: What is a Strict Mode Violation?
> *"Playwright locators expect to find **exactly 1** element. If a locator matches 2 or more elements, Playwright throws a Strict Mode error so you don't click the wrong one. You fix it by making the locator more specific, or using `.first()` / `.last()`."*

### Q15: How do you take screenshots and videos on failure?
> *"In `playwright.config.ts`, we set `screenshot: 'only-on-failure'` and `video: 'retain-on-failure'`. For a manual screenshot, we use `await page.screenshot({ path: 'pic.png' })`."*

### Q16: How do you wait for an API call to finish in the UI?
> *"Using `await page.waitForResponse(res => res.url().includes('/api/login') && res.status() === 200)`."*

### Q17: Can Playwright test mobile apps?
> *"Playwright tests mobile **websites** by simulating phone screen sizes and touch (like iPhone 12 or Pixel 5). It cannot test native Android `.apk` or iOS `.ipa` apps — for those we use Appium."*

### Q18: What is the Playwright Trace Viewer?
> *"It is a time-travel debugging tool. When `trace: 'on-first-retry'` is enabled, Playwright records screenshots, DOM snapshots, console logs, and network calls for every step so you can see exactly why a test failed."*

### Q19: Why do we use `storageState`?
> *"To save login cookies into a file (`auth.json`) after logging in once, so all other tests start already logged in without wasting time repeating the login UI."*

### Q20: What is the difference between `page.url()` and `await page.title()`?
> *" `page.url()` is synchronous (does NOT need `await`) because Playwright already knows the current URL. `await page.title()` is asynchronous (NEEDS `await`) because Playwright has to ask the browser page for its title."*
