import { test, expect } from '@playwright/test';
import fs from 'fs';

// Website: https://the-internet.herokuapp.com

test('1. Upload a file and verify it succeeded', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');

  // Step 1: Select the file using in-built getByRole('button', { name: 'Choose File' })
  await page.getByRole('button', { name: 'Choose File' }).setInputFiles('sample.txt');

  // Step 2: Click the Upload button
  await page.getByRole('button', { name: 'Upload' }).click();

  // Step 3: Validate the success heading and uploaded file name using in-built locators
  await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
  await expect(page.getByText('sample.txt')).toBeVisible();
});

test('2. Download a file and verify it saved', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/download');

  // Step 1: Start waiting for download BEFORE clicking the link
  const downloadPromise = page.waitForEvent('download');

  // Step 2: Click the first .png file link on the page
  await page.getByRole('link', { name: '.png' }).first().click();

  // Step 3: Catch the downloaded file
  const download = await downloadPromise;

  // Step 4: Save the file to ./downloads/ folder
  const fileName = download.suggestedFilename();
  const savePath = './downloads/' + fileName;
  await download.saveAs(savePath);

  // Step 5: Verify the file actually exists on your computer
  expect(fs.existsSync(savePath)).toBe(true);
});
