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

test.describe('Checkout Overview Validation', () => {

  let loginPage = LoginPage;
  let productPage = ProductPage;
  let cartPage = CartPage;
  let checkoutPage = CheckoutPage;
  let checkoutOverview = CheckoutOverviewPage;

    test.beforeEach(async({page})=>{
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);
        checkoutOverview = new CheckoutOverviewPage(page);

        await page.goto(BASE_URL)
        await loginPage.login(USERNAME,PASSWORD)
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
        await productPage.addSomeProductsToCart(productsToCart)
        await productPage.clickOnCart();
        await cartPage.clickCheckoutBtn();
        await checkoutPage.fillCheckoutDetails(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
        await checkoutPage.clickContinue();
    })

    test('Checkout Overview Page UI Elements Validation', async ({page}) => {
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
        const elements = await checkoutOverview.getCheckoutOverviewElements()
        expect((await elements).pageInfo).toBeVisible();
        expect((await elements).cancelBtn).toBeVisible();
        expect((await elements).finishBtn).toBeVisible();
        await page.waitForTimeout(1000)
    })

    test('Cancel Button Validation', async ({page}) => {
        await checkoutOverview.clickCancel();
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    })

    test('Item SubTotal Validation', async ({page}) => {
        const overviewProducts = await checkoutOverview.getOverviewProducts(); 
        const calculatedTotal = overviewProducts.reduce((sum,{price}) => sum + parseFloat(price.replace("$","")),0)
        const itemSubtotal = await  checkoutOverview.getItemSubTotal();
        expect(calculatedTotal).toBe(itemSubtotal)
    })

    test.only('Final Item Total Validation', async ({page}) => {
    
        const itemSubTotal = await checkoutOverview.getItemSubTotal();
        const tax = await checkoutOverview.getTax();
        const itemTotal = await checkoutOverview.getItemTotal();

        const expectedTotal = itemSubTotal + tax;
        expect(itemTotal).toBe(expectedTotal);
    })

})