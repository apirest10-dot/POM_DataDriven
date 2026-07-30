import { AdminLoginPage } from "../Pages/AdminLoginPage";
import { SuppliersPage } from "../Pages/SuppliersPage";
import { CustomersPage } from "../Pages/CustomersPage";
import { AdminLogoutPage } from "../Pages/AdminLogoutPage";
import  data from "../TestData/ERPData.json"
import test from "@playwright/test";
//console.log(data)
let loginpage : AdminLoginPage
let logout :AdminLogoutPage
let spage : SuppliersPage
let cpage: CustomersPage
test.beforeEach(async ({page})=>{
    loginpage = new AdminLoginPage(page)
    await loginpage.navigateTo(process.env.BASE_URL!)
    await loginpage.ERP_Login(process.env.BASE_USER!,process.env.BASE_PASS!)

})
test.describe('ERP Module Management',()=>{
for (const sup of data.suppliers) {
    test(`Validate Supplier ${sup.SupplierName}`,async({page})=>{
        spage = new SuppliersPage(page)
        await spage.fillSupplierDeatils(
            sup.SupplierName,
            sup.Address,
            sup.City,
            sup.Country,
            sup.ContactPerson,
            sup.PhoneNumber,
            sup.Email,
            sup.MobileNumber,
            sup.Notes

        )

    })
}
for (const cus of data.customers) {
    test(`Validate customer ${cus.CustomerName}`,async({page})=>{
        cpage = new CustomersPage(page)
        await cpage.fillCustomerDeatils(
            cus.CustomerName,
            cus.Address,
            cus.City,
            cus.Country,
            cus.ContactPerson,
            cus.PhoneNumber,
            cus.Email,
            cus.MobileNumber,
            cus.Notes

        )
    })
    
}

})