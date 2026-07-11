import { Page } from '@playwright/test'
import { checkoutOverviewLocators } from "../locators/CheckoutOverViewLocators";

export class CheckoutOverviewPage{
    constructor(private page : Page)
    {
    }

    async getCheckoutOverviewElements(){
            return {
                pageInfo: this.page.locator(checkoutOverviewLocators.pageTitle),
                cancelBtn: this.page.locator(checkoutOverviewLocators.cancelBtn),
                finishBtn: this.page.locator(checkoutOverviewLocators.finishBtn)
            }
        }


    async getOverviewProducts(){
        const allNames = await this.page.locator(checkoutOverviewLocators.productNames).allTextContents();
                const allDescriptions = await this.page.locator(checkoutOverviewLocators.productDescription).allTextContents();
                const allPrices = await this.page.locator(checkoutOverviewLocators.productPrices).allTextContents();
        
                const allCartProducts  = allNames.map((_, i) => ({
                    name: allNames[i].trim(),
                    description: allDescriptions[i].trim(),
                    price: allPrices[i].trim()
                }))
                return allCartProducts;
    }
    
    async getItemSubTotal(){
        const text = await this.page.locator(checkoutOverviewLocators.itemSubTotal).textContent();
        return parseFloat(text!.replace("Item total: $","").trim())
    }

    async getTax(){
        const text = await this.page.locator(checkoutOverviewLocators.tax).textContent();
        return parseFloat(text!.replace("Tax: $","").trim())
    }

    async getItemTotal(){
        const text = await this.page.locator(checkoutOverviewLocators.itemTotal).textContent();
        return parseFloat(text!.replace("Total: $","").trim())
    }

    async clickCancel(){
        await this.page.locator(checkoutOverviewLocators.cancelBtn).click();
    }

    async clickFinish(){
        await this.page.locator(checkoutOverviewLocators.finishBtn).click();
    }
}