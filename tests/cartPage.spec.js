import { test, expect } from '@playwright/test';
import { productLocators } from '../locators/ProductLocators';
import { BASE_URL, USERNAME, PASSWORD } from '../utils/envConfig';
import { ProductPage } from '../pages/ProductPage';
import { LoginPage } from '../pages/LoginPage'
import { LoginLocators } from '../locators/LoginLocators';
import { productsToCart } from '../test-data/products'
import { CartPage } from '../pages/CartPage';

test.describe('Cart Page Validation', () => {

  let loginPage = LoginPage;
  let productPage = ProductPage;
  let cartPage =CartPage;

    test.beforeEach(async({page})=>{
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);

        await page.goto(BASE_URL)
        await loginPage.login(USERNAME,PASSWORD)
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    })

    test("URL and UI Elements Validation",async({page})=>{

        await productPage.addFirstProductToCart()
        await productPage.clickOnCart();
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')

        const elements = cartPage.getCartElements()
        expect((await elements).cartTitle).toBeVisible();
        expect((await elements).shoppingCart).toBeVisible();
        expect((await elements).checkout).toBeVisible();
        await page.waitForTimeout(3000)
    })

    test("Contionous Shopping Button Validation",async({page})=>{

        await productPage.addFirstProductToCart()
        await productPage.clickOnCart();
        await cartPage.clickContinueShopping();
        await page.waitForTimeout(3000);
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    })

    test("Single Products Validation",async({page})=>{

        const singleProduct = await productPage.getSingleProductDetail();
        await productPage.addFirstProductToCart();   
        await productPage.clickOnCart();
        
        const cartProducts = await cartPage.getCartProducts();
        expect(cartProducts[0]).toEqual(singleProduct)
    })

    test("All Products Validation",async({page})=>{

        const allProducts = await productPage.getAllProductDetails();
        await productPage.addAllProductsToCart();   
        await productPage.clickOnCart();
        
        const cartProducts = await cartPage.getCartProducts();
        expect(cartProducts).toEqual(allProducts)
    })

    test("Specific Products Validation",async({page})=>{

        const someProducts = await productPage.getMultipleProductDetails(productsToCart);
        await productPage.addSomeProductsToCart(productsToCart);
        await productPage.clickOnCart();
        
        const cartProducts = await cartPage.getCartProducts();
        expect(cartProducts).toEqual(someProducts)
    })

    test("Remove Product Validation",async({page})=>{

        await productPage.addAllProductsToCart();   
        await productPage.clickOnCart();

        const initialProduct = await cartPage.getCartProducts();
        expect(initialProduct.length).toBeGreaterThan(0)
        await cartPage.removeFirstProduct();

        const updatedCart = await cartPage.getCartProducts();
        expect(updatedCart.length).toBe(initialProduct.length-1);
        console.log(updatedCart.length);
    })
})