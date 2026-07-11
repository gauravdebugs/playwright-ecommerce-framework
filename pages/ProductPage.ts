import { cartLocators } from "../locators/CartLocators";
import { productLocators } from "../locators/ProductLocators";
import { Page } from "@playwright/test"

export class ProductPage{
    constructor(private page : Page)
    {
    }

    async about(){
        await this.page.click(productLocators.settingsIcon)
        await this.page.click(productLocators.aboutLink)
    }

    async logout(){
        await this.page.click(productLocators.settingsIcon)
        await this.page.click(productLocators.logoutLink)
    }

    async productDisplay(){
        const names = await this.page.locator(productLocators.productNames).allTextContents();
        const description = await this.page.locator(productLocators.productDescription).allTextContents();
        const price = await this.page.locator(productLocators.productPrices).allTextContents();
        const btnCount = await this.page.locator(productLocators.addToCartButton).count();

        if(names.length===0)
            throw new Error("No products Found!")

        if(names.length !== description.length || names.length !== price.length || names.length !== btnCount)
            throw new Error("There is mismatch between the Product Details")
    }

    async addFirstProductToCart(){
        await this.page.locator(productLocators.addToCartButton).first().click();
    }

    async addAllProductsToCart(){
        const buttons = await this.page.locator(productLocators.addToCartButton)
        const count = await buttons.count();

        for(let i=0;i<count;i++)
        {
            await buttons.nth(i).click();
            await this.page.waitForTimeout(3000);
        }
    }

    async addSomeProductsToCart(productName:string){
        const addProducts = await this.page.locator(productLocators.productNames)
        const count = await addProducts.count();

        for(let i=0;i<count;i++)
        {
            const name = await addProducts.nth(i).textContent();
            if(name && productName.includes(name.trim()))
            {
                await this.page.locator(productLocators.addToCartButton).nth(i).click();
                await this.page.waitForTimeout(3000);
            }
            
        }
    }

    async filterByAtoZ(){
        await this.page.selectOption(productLocators.filterDropdown,'az')
    }

    async filterByZtoA(){
        await this.page.selectOption(productLocators.filterDropdown,'za')
    }

    async filterByLowtoHigh(){
        await this.page.selectOption(productLocators.filterDropdown,'lohi')
    }

    async filterByHightoLow(){
        await this.page.selectOption(productLocators.filterDropdown,'hilo')
    }

    async getProductNames(){
        return await this.page.locator(productLocators.productNames).allTextContents();
    }

    async getProductPrices(){
        const prices = await this.page.locator(productLocators.productPrices).allTextContents();
        return prices.map(price => parseFloat(price.replace('$', '')))
    }

    async clickOnCart(){
        await this.page.locator(productLocators.cartLink).click();
    }

    async getSingleProductDetail(){
        const name = await this.page.locator(cartLocators.productNames).first().textContent();
        const description = await this.page.locator(cartLocators.productDescription).first().textContent();
        const price = await this.page.locator(cartLocators.productPrices).first().textContent();

        return {
            name: name?.trim(),
            description: description?.trim(),
            price: price?.trim()
        };
    }

    async getMultipleProductDetails(productName : string[]){
        const allNames = await this.page.locator(cartLocators.productNames).allTextContents();
        const allDescriptions = await this.page.locator(cartLocators.productDescription).allTextContents();
        const allPrices = await this.page.locator(cartLocators.productPrices).allTextContents();

        const allProducts  = allNames.map((_, i) => ({
            name: allNames[i].trim(),
            description: allDescriptions[i].trim(),
            price: allPrices[i].trim()
        }))
        return allProducts.filter( p => productName.includes(p.name));
    }

    async getAllProductDetails(){
        const allNames = await this.page.locator(productLocators.productNames).allTextContents();
        const allDescriptions = await this.page.locator(productLocators.productDescription).allTextContents();
        const allPrices = await this.page.locator(productLocators.productPrices).allTextContents();

        const allProducts  = allNames.map((_, i) => ({
            name: allNames[i].trim(),
            description: allDescriptions[i].trim(),
            price: allPrices[i].trim()
        }))
        return allProducts;
    }
}