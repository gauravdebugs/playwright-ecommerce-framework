import { test, expect } from '@playwright/test';
import { productLocators } from '../locators/ProductLocators';
import { BASE_URL, USERNAME, PASSWORD } from '../utils/envConfig';
import { ProductPage } from '../pages/ProductPage';
import { LoginPage } from '../pages/LoginPage'
import { LoginLocators } from '../locators/LoginLocators';
import { productsToCart } from '../test-data/products'
import { CartPage } from '../pages/CartPage';
import { checkoutLocators } from '../locators/CheckoutLocators';
import { CheckoutPage } from '../pages/CheckoutPage';
import { checkoutData } from '../test-data/checkout'

test.describe('Checkout Page Validation', () => {

  let loginPage = LoginPage;
  let productPage = ProductPage;
  let cartPage = CartPage;
  let checkoutPage = CheckoutPage;

    test.beforeEach(async({page})=>{
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await page.goto(BASE_URL)
        await loginPage.login(USERNAME,PASSWORD)
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
        await productPage.addFirstProductToCart();
        await productPage.clickOnCart();
    })

    test('Checkout Page UI Elements Validation', async ({page}) => {
        await cartPage.clickCheckoutBtn();
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");

        const uiElements = await checkoutPage.getCheckoutElements();
        await expect(uiElements.pageTitle).toBeVisible();
        await expect(uiElements.cancel).toBeVisible();
        await expect(uiElements.continue).toBeVisible();
    })

    test('Cancel Button Validation', async ({page}) => {
        await cartPage.clickCheckoutBtn();
        await checkoutPage.clickCancel();
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
    })

    test('Continue Button Validation', async ({page}) => {
        await cartPage.clickCheckoutBtn();
        await checkoutPage.fillCheckoutDetails(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode)
        await checkoutPage.clickContinue();
        await page.waitForTimeout(1000)
    })

    test('Error Message Validation on Checkout Page', async ({page}) => {
        await cartPage.clickCheckoutBtn();
        await checkoutPage.clickContinue();
        const error = await checkoutPage.getErrorMsg();
        expect(error.trim()).toBe("Error: First Name is required")
    })

})