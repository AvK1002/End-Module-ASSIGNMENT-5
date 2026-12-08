const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('Practical 2 - create, retrieve, authenticate, delete and verify booking', async ({ request }) => {
  let bookingId;

  // Task 1: Create booking.
  const createResponse = await request.post(`${BASE_URL}/booking`, {
    data: {
      firstname: 'Script',
      lastname: 'Execute',
      totalprice: 1200,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-01-10',
        checkout: '2026-01-15'
      },
      additionalneeds: 'Breakfast'
    }
  });

  expect(createResponse.status()).toBe(200);
  expect(createResponse.headers()['content-type']).toContain('application/json');

  const createBody = await createResponse.json();
  bookingId = createBody.bookingid;
  expect(bookingId).toBeTruthy();
  console.log('Generated booking ID:', bookingId);

  // Task 2: Retrieve the booking using the ID extracted from POST.
  const getResponse = await request.get(`${BASE_URL}/booking/${bookingId}`);
  expect(getResponse.status()).toBe(200);

  const booking = await getResponse.json();
  expect(booking.firstname).toBe('Script');
  expect(booking.lastname).toBe('Execute');
  expect(booking.totalprice).toBe(1200);
  expect(booking.bookingdates.checkin).toBe('2026-01-10');

  // Task 3: Generate authentication token using environment variables.
  const username = process.env.RB_USERNAME;
  const password = process.env.RB_PASSWORD;

  expect(username, 'Set RB_USERNAME before running this test').toBeTruthy();
  expect(password, 'Set RB_PASSWORD before running this test').toBeTruthy();

  const authResponse = await request.post(`${BASE_URL}/auth`, {
    data: { username, password }
  });
  expect(authResponse.status()).toBe(200);

  const authBody = await authResponse.json();
  expect(authBody.token).toBeTruthy();
  const token = authBody.token;

  // Task 4: Delete the same booking using the token in the Cookie header.
  const deleteResponse = await request.delete(`${BASE_URL}/booking/${bookingId}`, {
    headers: { Cookie: `token=${token}` }
  });
  expect(deleteResponse.status()).toBe(201);

  // Task 5: Verify deletion. A 404 confirms the booking no longer exists.
  const verifyDeleteResponse = await request.get(`${BASE_URL}/booking/${bookingId}`);
  expect(verifyDeleteResponse.status()).toBe(404);
});

test('Negative API test - requesting a non-existent booking returns 404', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/booking/999999999`);
  expect(response.status()).toBe(404);
});
