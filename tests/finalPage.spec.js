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
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage'
import { checkoutOverviewLocators } from '../locators/CheckoutOverViewLocators';
import { FinalPage } from '../pages/FinalPage';
import { finalPageLocators } from '../locators/FinalPageLocators';

test.describe('Final Page  Validation', () => {

  let loginPage = LoginPage;
  let productPage = ProductPage;
  let cartPage = CartPage;
  let checkoutPage = CheckoutPage;
  let checkoutOverview = CheckoutOverviewPage;
  let finalPage = FinalPage;

    test.beforeEach(async({page})=>{
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);
        checkoutOverview = new CheckoutOverviewPage(page);
        finalPage = new FinalPage(page);

        await page.goto(BASE_URL)
        await loginPage.login(USERNAME,PASSWORD)
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
        await productPage.addSomeProductsToCart(productsToCart)
        await productPage.clickOnCart();
        await cartPage.clickCheckoutBtn();
        await checkoutPage.fillCheckoutDetails(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
        await checkoutPage.clickContinue();
        await checkoutOverview.clickFinish();
    })

    test('Checkout Validation', async ({page}) => {
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
        const elements = await finalPage.getFinalPageElements();
        expect((await elements).pageInfo).toBeVisible();
        expect((await elements).successMsg).toBeVisible();
        expect((await elements).backHomeBtn).toBeVisible();
    })

    test('Success Message Validation', async ({page}) => {
        const message = await finalPage.getSuccessMsg()
        expect(message).toBe("Thank you for your order!")
    })

    test('Back Hoem Button Validation', async ({page}) => {
        await finalPage.clickBackHomeBtn()
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    })

    test('Generate PDF Button Validation', async ({page}) => {
        await finalPage.generatePdfBtn()
    })

})