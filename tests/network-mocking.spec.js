const { test, expect } = require('@playwright/test');

test('Practical 1 - intercept fruits API and display mock data', async ({ page }) => {
  const mockFruits = [
    { name: 'mockApple', id: 101 },
    { name: 'mockMango', id: 102 }
  ];

  // Intercept the application's fruits API call and replace its response.
  await page.route('**/api/v1/fruits', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockFruits)
    });
  });

  // Observe the same intercepted API response to connect API and UI validation.
  const apiResponsePromise = page.waitForResponse(response =>
    response.url().includes('/api/v1/fruits')
  );

  await page.goto('https://demo.playwright.dev/api-mocking/');

  const apiResponse = await apiResponsePromise;
  expect(apiResponse.status()).toBe(200);
  expect(apiResponse.headers()['content-type']).toContain('application/json');

  const apiBody = await apiResponse.json();
  expect(apiBody).toEqual(mockFruits);

  // Verify that the data returned by the mocked API is rendered in the UI.
  await expect(page.getByText('mockApple', { exact: true })).toBeVisible();
  await expect(page.getByText('mockMango', { exact: true })).toBeVisible();
});
