import { test, expect } from '@playwright/test';

/**
 * API DELETE METHOD - Simple Example for Beginners
 * Goal: Delete/remove data from server
 */
test('API DELETE Request', async ({ request }) => {
  // Step 1: Send DELETE request to remove user
  // (Using jsonplaceholder.typicode.com — fast, free, and returns 200 on delete)
  const response = await request.delete('https://jsonplaceholder.typicode.com/users/2');

  // Step 2: Check status code is 200 (OK - Successful Delete)
  expect(response.status()).toBe(200);
});
