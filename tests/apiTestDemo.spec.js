import { test, expect } from '@playwright/test';

test('API Test Demo', async ({ request }) => {
    const response = await request.get('https://reqres.in/api/users?page=2', {
        headers: {
            'x-api-key': 'reqres-free-v1'
        }
    });
    expect(response.status()).toBe(200);
    const data = await response.json();
    console.log(data);
    expect(data).toBeInstanceOf(Object);
    expect(data.page).toBe(2);
});

test('API Test Demo - Create Post', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'test title',
            body: 'test body',
            userId: 11234
        },
    });
    const data = await response.json();
    console.log(" data ", data);
    expect(data).toMatchObject({
        title: 'test title',
        body: 'test body',
        userId: 11234
    });
});

test('API Test Demo - update Post', async ({ request }) => {
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
        data: {
            id: 1,
            title: 'test title1',
            body: 'test body',
            userId: 11234
        },
    });
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data).toMatchObject({
        title: 'test title1',
        body: 'test body',
        userId: 11234
    });
});

test('API Test Demo - patch Post', async ({ request }) => {
    const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {
        data: {
            title: 'test title2',
            body: 'test body',
        },
    });
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data).toMatchObject({
        title: 'test title2',
        body: 'test body',
        userId: 1
    });
});

test('API Test Demo - delete Post', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');

    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data).toMatchObject({});

});