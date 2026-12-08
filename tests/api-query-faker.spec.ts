import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { createBookingPayload } from '../utils/APIHelper';

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('Practical 4 - create booking with Faker and find its ID using query parameters', async ({ request }) => {
  const payload = createBookingPayload();

  // Task 2: Create a booking using the reusable helper-generated request body.
  const postResponse = await request.post(`${BASE_URL}/booking`, { data: payload });

  expect(postResponse.status()).toBe(200);
  expect(postResponse.statusText()).toBe('OK');
  expect(postResponse.headers()['content-type']).toContain('application/json');

  const postBody = await postResponse.json();
  const createdBookingId: number = postBody.bookingid;

  expect(createdBookingId).toBeTruthy();
  expect(postBody.booking.firstname).toBe(payload.firstname);
  expect(postBody.booking.lastname).toBe(payload.lastname);
  expect(postBody.booking.bookingdates.checkin).toBe(payload.bookingdates.checkin);
  expect(postBody.booking.bookingdates.checkout).toBe(payload.bookingdates.checkout);

  console.log('POST response:', JSON.stringify(postBody, null, 2));
  console.log('Created booking ID:', createdBookingId);

  // Task 3: Retrieve IDs by dynamically generated firstname and lastname.
  const getResponse = await request.get(`${BASE_URL}/booking`, {
    params: {
      firstname: payload.firstname,
      lastname: payload.lastname
    }
  });

  expect(getResponse.status()).toBe(200);
  expect(getResponse.statusText()).toBe('OK');

  const retrievedIds: Array<{ bookingid: number }> = await getResponse.json();
  expect(Array.isArray(retrievedIds)).toBe(true);
  retrievedIds.forEach(item => expect(item.bookingid).toEqual(expect.any(Number)));

  console.log('Retrieved booking IDs:', retrievedIds.map(item => item.bookingid));

  // Task 4: Confirm the GET response contains the ID created by the POST request.
  const matchingIds = retrievedIds.map(item => item.bookingid);
  expect(matchingIds).toContain(createdBookingId);
});
