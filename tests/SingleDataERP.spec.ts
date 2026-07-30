import { AdminLoginPage } from "../Pages/AdminLoginPage";
import { SuppliersPage } from "../Pages/SuppliersPage";
import { CustomersPage } from "../Pages/CustomersPage";
import { AdminLogoutPage } from "../Pages/AdminLogoutPage";
import test, { expect } from "@playwright/test";
let loginpage : AdminLoginPage
let spage : SuppliersPage
let cpage : CustomersPage
let logoutpage : AdminLogoutPage
//call login as pre condition
test.beforeEach(async({page})=>{
    loginpage = new AdminLoginPage(page)
    //call navigate url
    await loginpage.navigateTo(process.env.BASE_URL!)
    console.log(process.env.BASE_URL!)
    //call login method
    await loginpage.ERP_Login(process.env.BASE_USER!,process.env.BASE_PASS!)
    await expect(loginpage.HomePageIdentifier).toBeVisible()
})
test.describe('ERp Inventroy Management',()=>{
    //call supplier module
    test('Validate Supplier',async({page})=>{
        spage = new SuppliersPage(page)
        await spage.fillSupplierDeatils(
            'Ramesh',
            'Hyderabad',
            'Ameerpet',
            'India',
            'Supplierman',
            '8765432',
            'Test@gmail.com',
            '765432',
            'First supplier'

        )
    })
    //call customer module
    test('Validate Customer Module',async({page})=>{
        cpage = new CustomersPage(page)
        await cpage.fillCustomerDeatils(
            'Qedge',
            'Srnagar',
            'Kukatpally',
            'India',
            'Ranga',
            '654322',
            'testgmail.com',
            '8765498767',
            'First customer'

            
        )
    })
})
test.afterEach(async({page})=>{
    logoutpage = new AdminLogoutPage(page)
    await logoutpage.ERP_Logout()
})