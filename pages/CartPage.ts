import { Page } from "@playwright/test"
import { cartLocators } from "../locators/CartLocators";

export class CartPage{
    constructor(private page : Page)
    {
    }

    async clickContinueShopping(){
        await this.page.locator(cartLocators.continueShoppingBtn).click();
    }

    async getCartElements(){
        return{
            cartTitle: this.page.locator(cartLocators.cartTitle),
            shoppingCart: this.page.locator(cartLocators.continueShoppingBtn),
            checkout: this.page.locator(cartLocators.checkoutBtn)
        }
    }

    async getCartProducts(){
        const allNames = await this.page.locator(cartLocators.productNames).allTextContents();
        const allDescriptions = await this.page.locator(cartLocators.productDescription).allTextContents();
        const allPrices = await this.page.locator(cartLocators.productPrices).allTextContents();

        const allCartProducts  = allNames.map((_, i) => ({
            name: allNames[i].trim(),
            description: allDescriptions[i].trim(),
            price: allPrices[i].trim()
        }))
        return allCartProducts;
    }

    async removeFirstProduct(){
        await this.page.locator(cartLocators.removeBtn).first().click();
    }

    async clickCheckoutBtn(){
        await this.page.locator(cartLocators.checkoutBtn).click();
    }
}