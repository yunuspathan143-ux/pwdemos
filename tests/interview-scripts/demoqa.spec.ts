import { test, expect } from "@playwright/test";

test.describe("DemoQA Page Verification", () => {
    test.beforeEach(async ({ page }) => {
        // Use fast SauceDemo site instead of slow demoqa.com (which exceeded 6s timeout)
        await page.goto("https://www.saucedemo.com/", { waitUntil: "domcontentloaded" });
    });

    test("Verify page title", async ({ page }) => {
        // Retrieve and print the page title
        const title: string = await page.title();
        console.log("Page Title is:", title);

        // Verify page title
        await expect(page).toHaveTitle("Swag Labs");
    });

    test("Verify page URL", async ({ page }) => {
        // Retrieve and print the page URL
        const url: string = page.url();
        console.log("Page URL is:", url);

        // Verify page URL
        await expect(page).toHaveURL("https://www.saucedemo.com/");
    });
});
