import { Page } from "@playwright/test"
import { checkoutLocators } from "../locators/CheckoutLocators"

export class CheckoutPage
{
    constructor(private page : Page)
    {
    }

    async getCheckoutElements(){
        return {
            pageTitle: this.page.locator(checkoutLocators.checkoutTitle),
            cancel: this.page.locator(checkoutLocators.cancelBtn),
            continue: this.page.locator(checkoutLocators.continueBtn)
        }
    }

    async fillCheckoutDetails(firstName:string, lastName:string, zipcode:string){
        await this.page.fill(checkoutLocators.firstName,firstName)
        await this.page.fill(checkoutLocators.lastName,lastName)
        await this.page.fill(checkoutLocators.zipcode,zipcode)

    }

    async clickCancel(){
        await this.page.click(checkoutLocators.cancelBtn)
    }

    async clickContinue(){
        await this.page.click(checkoutLocators.continueBtn)
    }

    async getErrorMsg(){
        return await this.page.locator(checkoutLocators.errorMsg).textContent();
    }
}

