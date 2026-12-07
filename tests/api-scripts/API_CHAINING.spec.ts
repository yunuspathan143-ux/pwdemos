// Import 'test' (to write test cases) and 'expect' (to check results) from Playwright
import { test, expect } from '@playwright/test';

// Allow HTTPS requests even if a company network/proxy uses a self-signed SSL certificate
test.use({ ignoreHTTPSErrors: true });

// Create a test named 'Simple API Chaining Example'
// '{ request }' is Playwright's built-in tool for sending API calls (no browser or UI locators needed here)
test('Simple API Chaining Example', async ({ request }) => {

  // =========================================================================
  // STEP 1: LOGIN (POST request) -> Get a secret 'token'
  // =========================================================================

  // Send a POST request to the login URL with a username and password
  const loginResponse = await request.post('https://restful-booker.herokuapp.com/auth', {
    // 'data' is the JSON body we send to the server
    data: {
      // Send the username
      username: 'admin',
      // Send the password
      password: 'password123',
    },
  });

  // Check that the login worked (status code 200 means OK)
  expect(loginResponse.status()).toBe(200);

  // Convert the server's reply into a readable JavaScript object (JSON)
  const loginBody = await loginResponse.json();

  // Save the 'token' from the reply into a variable so we can use it later
  const myToken = loginBody.token;

  // Print the token in the terminal so we can see it
  console.log('Step 1 - Token received:', myToken);

  // =========================================================================
  // STEP 2: CREATE DATA (POST request) -> Get a new 'bookingid'
  // =========================================================================

  y  // Send a POST request to create a new hotel booking
  const createResponse = await request.post('https://restful-booker.herokuapp.com/booking', {
    // 'data' holds the new booking details we want to save on the server
    data: {
      // Guest's first name
      firstname: 'John',
      // Guest's last name
      lastname: 'Doe',
      // Total price of the booking
      totalprice: 150,
      // Whether deposit is paid (true or false)
      depositpaid: true,
      // Check-in and check-out dates
      bookingdates: {
        // Check-in date
        checkin: '2026-01-01',
        // Check-out date
        checkout: '2026-01-05',
      },
      // Any extra request from the guest
      additionalneeds: 'Breakfast',
    },
  });

  // Check that the booking was created (status code 200 means OK)
  expect(createResponse.status()).toBe(200);

  // Convert the server's reply into a readable JavaScript object (JSON)
  const createBody = await createResponse.json();

  // Save the new 'bookingid' from the reply into a variable (THIS IS API CHAINING!)
  const bookingId = createBody.bookingid;

  // Print the new booking ID in the terminal
  console.log('Step 2 - Created Booking ID:', bookingId);

  // =========================================================================
  // STEP 3: READ DATA (GET request) -> Use the 'bookingId' from Step 2
  // =========================================================================

  // Send a GET request using the 'bookingId' we got from Step 2
  const getResponse = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingId}`);

  // Check that we found the booking (status code 200 means OK)
  expect(getResponse.status()).toBe(200);

  // Convert the server's reply into a readable JavaScript object (JSON)
  const getBody = await getResponse.json();

  // Check that the first name in the reply matches 'John'
  expect(getBody.firstname).toBe('John');

  // Check that the last name in the reply matches 'Doe'
  expect(getBody.lastname).toBe('Doe');

  // Print the fetched booking details in the terminal
  console.log('Step 3 - Fetched Booking:', getBody.firstname, getBody.lastname);

  // =========================================================================
  // STEP 4: DELETE DATA (DELETE request) -> Use 'myToken' (Step 1) + 'bookingId' (Step 2)
  // =========================================================================

  // Send a DELETE request to remove the booking we created
  const deleteResponse = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
    // 'headers' send extra info to the server, like our login token
    headers: {
      // Pass 'myToken' from Step 1 inside a Cookie so the server allows us to delete
      Cookie: `token=${myToken}`,
    },
  });

  // Check that the booking was deleted (this server returns 201 for successful delete)
  expect(deleteResponse.status()).toBe(201);

  // Print a success message in the terminal
  console.log('Step 4 - Deleted Booking ID:', bookingId);
});
