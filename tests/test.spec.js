import { test, expect } from '@playwright/test';

test('apitest', async ({ request }) => {
    const response = await request.get('https://restful-api.dev/')
    const data = await response.json();
    console.log(data);

})

test('API Test Demo', async ({ request }) => {
    const response = await request.get('https://restful-api.dev/');
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data).toBeInstanceOf(Object);
    expect(data.page).toBe(2);
});