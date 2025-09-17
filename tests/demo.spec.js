import { test, expect } from '@playwright/test';

test('Find total', async ({ page }) => {
    await page.goto('https://letcode.in/');
    await page.getByRole('link', { name: 'Work-Space' }).click();
    await page.getByRole('link', { name: 'Simple table' }).click();

    const itemTotal = page.locator('//table[@id="shopping"]/tbody/tr/td[2]');
    const count = await itemTotal.count();

    let itemPrice = 0;
    let totalItemPrice = 0;

    for (let i = 0; i < count; i++) {
        itemPrice = parseFloat(await itemTotal.nth(i).textContent());
        totalItemPrice += itemPrice;
    }

    const totalPriceStr = await page.locator('//table[@id="shopping"]/tfoot/td[2]/b').textContent();
    const totalPriceInTable = parseFloat(totalPriceStr);

    expect(totalPriceInTable).toBe(totalItemPrice);
    await page.close();
})

test('new tab', async ({ browser }) => {
    const page = await browser.newPage();
    await page.goto('https://letcode.in/');

    expect(page.url()).toBe('https://letcode.in/');
    expect(await page.title()).toMatch('LetCode');

    const page1 = await browser.newPage();
    await page1.goto('https://saucelabs.com/');
    expect(page1.url()).toBe('https://saucelabs.com/');
    expect(await page1.title()).toMatch('Sauce Labs');


    await page.bringToFront();

})


test('get option list', async ({ page }) => {
    await page.goto('https://letcode.in/');
    await page.getByRole('link', { name: 'Work-Space' }).click();

    await page.getByRole('link', { name: 'Drop-Down' }).click();
    const options = await page.locator('//select[@id="superheros"]/option').allTextContents();
    console.log(options);
    console.log("options ", options.length);

    const langOptions = await page.locator('//select[@id="lang"]/option').allTextContents();
    console.log(langOptions);
    console.log("langOptions ", langOptions.length);

    await page.close();
})