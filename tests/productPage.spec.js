import { test, expect } from '@playwright/test';
import { productLocators } from '../locators/ProductLocators';
import { BASE_URL, USERNAME, PASSWORD } from '../utils/envConfig';
import { ProductPage } from '../pages/ProductPage';
import { LoginPage } from '../pages/LoginPage'
import { LoginLocators } from '../locators/LoginLocators';
import { productsToCart } from '../test-data/products'

test.describe('Product Page Validation', () => {

  let loginPage = LoginPage;
  let productPage = ProductPage;

    test.beforeEach(async({page})=>{
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);

        await page.goto(BASE_URL)
        await loginPage.login(USERNAME,PASSWORD)
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    })

    test('Validate ABout Page',async({page})=>{
        await productPage.about();
        await expect(page).toHaveTitle('Sauce Labs: Cross Browser Testing, Selenium Testing & Mobile Testing')
        //await expect(page.locator(productLocators.bookDemoButton)).toBeVisible();
        await expect(page.locator(productLocators.tryForFreeButton)).toBeVisible();
        //await expect(page.locator(productLocators.newLoginButton)).toBeVisible();
    })

    test('Validate LogOut Functionality',async({page})=>{
        await productPage.logout();
        await expect(page.locator(LoginLocators.loginButton)).toBeVisible();
    })

    test('Validate Product page',async({page})=>{
        await productPage.productDisplay();
        await productPage.addFirstProductToCart();
        await productPage.addAllProductsToCart();
    })

    test('Add Specific Product to Cart',async({page})=>{
        await productPage.addSomeProductsToCart(productsToCart)
    })

    test('Filter by name A to Z',async({page})=>{
        await productPage.filterByAtoZ();
        const names = await productPage.getProductNames();
        const sorted = [...names].sort();
        expect(names).toEqual(sorted);
    })

    test('Filter by name Z to A',async({page})=>{
        await productPage.filterByZtoA();
        const names = await productPage.getProductNames();
        const sorted = [...names].sort().reverse();
        expect(names).toEqual(sorted);
    })

    test.only('Filter by price Low to High',async({page})=>{
        await productPage.filterByLowtoHigh();
        const prices = await productPage.getProductPrices();
        const sorted = [...prices].sort((a,b) => a-b );
        expect(prices).toEqual(sorted);
    })

    test.only('Filter by price High to Low',async({page})=>{
        await productPage.filterByHightoLow();
        const prices = await productPage.getProductPrices();
        const sorted = [...prices].sort((a,b) => b-a );
        expect(prices).toEqual(sorted);
    })
    

})