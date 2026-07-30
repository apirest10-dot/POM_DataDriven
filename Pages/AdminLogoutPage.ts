import { Locator, Page } from "@playwright/test";

export class AdminLogoutPage{
    page: Page
    readonly logoutlink : Locator
    constructor(page:Page)
    {
        this.page =page
        this.logoutlink = page.locator('#mi_logout')
    }
    //method for logout
    async ERP_Logout()
    {
        await this.logoutlink.waitFor()
        await this.logoutlink.click()
    }
}