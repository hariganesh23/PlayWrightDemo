import { test, expect } from '@playwright/test'

test('testcase1', async ({ page }) => {
    await page.goto('https://letcode.in/')
    await page.locator("//a[contains(text(),'Work-Space')]").click();
    // await page.locator("//a[contains(text(),'Dialog')]").click();
    // await page.locator(`//button[@id="accept"]`).click()


    await page.locator("//a[contains(text(),'Inner HTML')]").click();
    const frame = page.frameLocator("//iframe[@id='firstFr']")

    await frame.locator("//h1[contains(text(),'Enter Details')]").isVisible()

    await frame.locator('//input[@placeholder="Enter name"]').fill('Hari Ganesh')
    await frame.locator('//input[@placeholder="Enter email"]').fill('Rajavel')


    const innerFrame = page.frameLocator("//iframe[@src='innerframe']")
    await innerFrame.locator("//label[contains(text(),'Email')]").isVisible()






})