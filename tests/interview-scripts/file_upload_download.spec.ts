import { test, expect } from '@playwright/test';
import fs from 'fs';

// Website: https://playground.qatools.dev/widgets (fast practice site)

test('1. Upload a file and verify it succeeded', async ({ page }) => {
  await page.goto('https://playground.qatools.dev/widgets#upload', { waitUntil: 'domcontentloaded' });

  // Step 1: Select the file using built-in getByTestId locator
  await page.getByTestId('file-upload').setInputFiles('sample.txt');

  // Step 2: Validate the uploaded file name appears using built-in getByText
  await expect(page.getByText('sample.txt')).toBeVisible();
});

test('2. Download a file and verify it saved', async ({ page }) => {
  await page.goto('https://playground.qatools.dev/widgets#download', { waitUntil: 'domcontentloaded' });

  // Step 1: Start waiting for download BEFORE clicking the button
  const downloadPromise = page.waitForEvent('download');

  // Step 2: Click the download button using built-in getByRole
  await page.getByRole('button', { name: /Download products\.csv/i }).click();

  // Step 3: Catch the downloaded file
  const download = await downloadPromise;

  // Step 4: Save the file to ./downloads/ folder
  const fileName = download.suggestedFilename();
  const savePath = './downloads/' + fileName;
  await download.saveAs(savePath);

  // Step 5: Verify the file actually exists on your computer
  expect(fs.existsSync(savePath)).toBe(true);
});
