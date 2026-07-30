import { AdminLoginPage } from "../Pages/AdminLoginPage";
import { SuppliersPage } from "../Pages/SuppliersPage";
import { CustomersPage } from "../Pages/CustomersPage";
import { AdminLogoutPage } from "../Pages/AdminLogoutPage";
import { ExcelFileUtil } from "../Utils/ExcelFileUtil";
import path from "path";
import test, { expect } from "@playwright/test";

let filepath = path.join(__dirname,"../TestData/ERPDataExcel.xlsx")
//store sheets 
let suppdata:any
let cusdata:any
try {
    suppdata =ExcelFileUtil.getExcelData(filepath,"supplier")
    cusdata = ExcelFileUtil.getExcelData(filepath,"customer")
    //console.log(suppdata)
    //console.log(cusdata)
} catch (error) {
    console.log(error)
}
let loginpage:AdminLoginPage
let supp: SuppliersPage
let cuss:CustomersPage
let logoutpage: AdminLogoutPage
test.beforeEach(async({page})=>{
    loginpage = new AdminLoginPage(page)
    await loginpage.navigateTo(process.env.BASE_URL!)
    await loginpage.ERP_Login(process.env.BASE_USER!,process.env.BASE_PASS!)
    await expect(loginpage.HomePageIdentifier).toBeVisible()
})
test.describe('ERP Management Modules',()=>{
    //test case supplier module
    for (const datasup of suppdata) {
        test(`Supplier With MultipeData ${datasup.city}`,async({page})=>{
            supp = new SuppliersPage(page)
            await supp.fillSupplierDeatils(
                datasup.suppliername,
                datasup.Address,
                datasup.city,
                datasup.country,
                datasup.cperson,
                datasup.pnumber,
                datasup.email,
                datasup.mnumber,
                datasup.notes
            )
        })
    }
    for (const data of cusdata) {
        test(`Cuatomer with Multiple data ${data.Address}`,async({page})=>{
            cuss = new CustomersPage(page)
            await cuss.fillCustomerDeatils(
                data.customername,
                data.Address,
                data.city,
                data.country,
                data.cperson,
                data.pnumber,
                data.email,
                data.mnumber,
                data.notes
                

            )
        })
    }
})


test.afterEach(async({page})=>{
    logoutpage = new AdminLogoutPage(page)
    await logoutpage.ERP_Logout()
})