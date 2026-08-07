import { Locator, Page } from "@playwright/test";
export class AdminLoginPage{
    page:Page
    readonly username: Locator
    readonly password: Locator
    readonly loginbtn : Locator
    HomePageIdentifier :Locator
    //initilize value for above varibales under constructor
    constructor(page:Page)
    {
        this.page=page
        this.username = page.locator('#username')
        this.password = page.locator('#password')
        this.loginbtn = page.locator('#btnsubmit')
        this.HomePageIdentifier =page.locator('#ewPageCaption')

    }
    //method for launching url
     async navigateTo(url:string)
    {
        await this.page.goto(url)
    }
    //method for login
      async ERP_Login(user:string,pass:string)
    {
        await this.username.waitFor({state:'visible'})
        await this.username.clear()
        await this.username.fill(user)
        await this.password.clear()
        await this.password.fill(pass)
        await this.loginbtn.click()
    }

}