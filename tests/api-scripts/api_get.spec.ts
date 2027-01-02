import { test, expect } from '@playwright/test';

/**
 * API GET METHOD - Simple Examples for Beginners
 * Goal: Read data from server
 */

// 1. WITHOUT AUTHORIZATION (Public API - no login token needed)
test('1. API GET Request (Without Authorization)', async ({ request }) => {
  // Step 1: Send GET request to server (jsonplaceholder — fast, free, no rate limit)
  const response = await request.get('https://jsonplaceholder.typicode.com/users/2');

  // Step 2: Check status code is 200 (OK)
  expect(response.status()).toBe(200);

  // Step 3: Parse response JSON data
  const body = await response.json();

  // Step 4: Verify response data
  expect(body.name).toBe('Ervin Howell');
  expect(body.id).toBe(2);
});

// 2. WITH AUTHORIZATION (Private API - needs a Bearer token in headers)
test('2. API GET Request (With Authorization)', async ({ request }) => {
  // Step 1: Send GET request with Authorization Bearer token in headers
  // (httpbin.org/bearer echoes the token back; reqres.in /api/* now requires x-api-key instead of Bearer)
  const response = await request.get('https://httpbin.org/bearer', {
    headers: {
      // Authorization proves to the server that you are logged in (Bearer Token)
      'Authorization': 'Bearer my-secret-token',

      // Or if the server uses an API Key instead of Bearer Token:
      // 'x-api-key': 'my-api-key-123'
    }
  });

  // Step 2: Check status code is 200 (OK)
  expect(response.status()).toBe(200);

  // Step 3: Parse response JSON data
  const body = await response.json();

  // Step 4: Verify Bearer token was accepted
  expect(body.authenticated).toBe(true);
  expect(body.token).toBe('my-secret-token');
});
