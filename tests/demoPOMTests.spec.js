import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.js';
import { HomePage } from '../pages/home.js';
import { ProductDetailsPage } from '../pages/productDetails.js';
import { loginTestData } from "../testData/testData.js";
import { CartPage } from '../pages/cart.js';
import { CheckoutPage } from '../pages/checkout.js';
import { ReviewOrderPage } from '../pages/reviewOrder.js';


test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.launchUrl(loginTestData.url);
});

test.afterEach(async ({ page }) => {
  await page.close();
});

test('test invalid login', async ({ page }) => {
  const login = new LoginPage(page);

  await login.fillUsername(loginTestData.invalidCredentials.username);
  await login.fillPassword(loginTestData.invalidCredentials.password);
  await login.clickLoginButton();
  await login.validateErrorMessage(loginTestData.expectedErrorMessage);
});


test('test add to Cart flow', async ({ page }) => {
  const login = new LoginPage(page);
  const home = new HomePage(page);
  const productDetails = new ProductDetailsPage(page);
  await login.fillUsername(loginTestData.validCredentials.username);
  await login.fillPassword(loginTestData.validCredentials.password);
  await login.clickLoginButton();

  await home.validateItemName(loginTestData.expectedItemName);
  await home.clickItemName();

  await productDetails.validateItemName(loginTestData.expectedItemName);
  await productDetails.validateItemPrice(loginTestData.expectedItemPrice);
  await productDetails.clickAddToCartButton();
  await productDetails.validateRemoveButtonIsVisible();
  await productDetails.clickCartIcon();
});


test('test checkout flow', async ({ page }) => {
  const login = new LoginPage(page);
  const home = new HomePage(page);
  const productDetails = new ProductDetailsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const reviewOrder = new ReviewOrderPage(page);

  await login.fillUsername(loginTestData.validCredentials.username);
  await login.fillPassword(loginTestData.validCredentials.password);
  await login.clickLoginButton();

  await home.validateItemName(loginTestData.expectedItemName);
  await home.clickItemName();

  await productDetails.validateItemName(loginTestData.expectedItemName);
  await productDetails.validateItemPrice(loginTestData.expectedItemPrice);
  await productDetails.clickAddToCartButton();
  await productDetails.validateRemoveButtonIsVisible();
  await productDetails.clickCartIcon();

  await cart.validateItemName(loginTestData.expectedItemName);
  await cart.validateItemPrice(loginTestData.expectedItemPrice);
  await cart.validateItemQuantity(loginTestData.expectedItemQuantity);
  await cart.isContinueShoppingButtonVisible();
  await cart.clickCheckoutButton();

  await checkout.enterFirstName('testt');
  await checkout.enterLastName('est');
  await checkout.enterPostalCode('72713');
  await checkout.clickContinueButton();


  await reviewOrder.validateSubTotalInfo(loginTestData.expectedSubTotal);
  await reviewOrder.validateTaxInfo(loginTestData.expectedTax);
  await reviewOrder.isOrderTotalVisible();
  await reviewOrder.isPaymentInfoVisible();
  await reviewOrder.isShippingInfoVisible();
  await reviewOrder.clickFinishButton();


  await reviewOrder.isOrderCompleteLabelVisible();
  await reviewOrder.isOrderCompleteTextVisible();
  await reviewOrder.isBackToProductsButtonVisible();

  // Open new tab or window 
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click('[locator]')
  ])

  await newPage.waitForLoadState();
  await newPage.screenshot({ path: 'screenshot.png' });


  // switch between 2 tabs 
  const pages = context.pages();
  await pages[0].bringToFront();
  await pages[1].bringToFront();

  // handle alert
  page.on('dialog', async dialog => {
    await dialog.accept();
  });
});