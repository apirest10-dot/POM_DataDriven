# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SingleDataERP.spec.ts >> ERp Inventroy Management >> Validate Supplier
- Location: tests\SingleDataERP.spec.ts:22:9

# Error details

```
Error: page.goto: url: expected string, got undefined
```

```
Test timeout of 30000ms exceeded while running "afterEach" hook.
```

# Test source

```ts
  1  | import { AdminLoginPage } from "../Pages/AdminLoginPage";
  2  | import { SuppliersPage } from "../Pages/SuppliersPage";
  3  | import { CustomersPage } from "../Pages/CustomersPage";
  4  | import { AdminLogoutPage } from "../Pages/AdminLogoutPage";
  5  | import test, { expect } from "@playwright/test";
  6  | let loginpage : AdminLoginPage
  7  | let spage : SuppliersPage
  8  | let cpage : CustomersPage
  9  | let logoutpage : AdminLogoutPage
  10 | //call login as pre condition
  11 | test.beforeEach(async({page})=>{
  12 |     loginpage = new AdminLoginPage(page)
  13 |     //call navigate url
  14 |     await loginpage.navigateTo(process.env.BASE_URL!)
  15 |     console.log(process.env.BASE_URL!)
  16 |     //call login method
  17 |     await loginpage.ERP_Login(process.env.BASE_USER!,process.env.BASE_PASS!)
  18 |     await expect(loginpage.HomePageIdentifier).toBeVisible()
  19 | })
  20 | test.describe('ERp Inventroy Management',()=>{
  21 |     //call supplier module
  22 |     test('Validate Supplier',async({page})=>{
  23 |         spage = new SuppliersPage(page)
  24 |         await spage.fillSupplierDeatils(
  25 |             'Ramesh',
  26 |             'Hyderabad',
  27 |             'Ameerpet',
  28 |             'India',
  29 |             'Supplierman',
  30 |             '8765432',
  31 |             'Test@gmail.com',
  32 |             '765432',
  33 |             'First supplier'
  34 | 
  35 |         )
  36 |     })
  37 |     //call customer module
  38 |     test('Validate Customer Module',async({page})=>{
  39 |         cpage = new CustomersPage(page)
  40 |         await cpage.fillCustomerDeatils(
  41 |             'Qedge',
  42 |             'Srnagar',
  43 |             'Kukatpally',
  44 |             'India',
  45 |             'Ranga',
  46 |             '654322',
  47 |             'testgmail.com',
  48 |             '8765498767',
  49 |             'First customer'
  50 | 
  51 |             
  52 |         )
  53 |     })
  54 | })
> 55 | test.afterEach(async({page})=>{
     |      ^ Test timeout of 30000ms exceeded while running "afterEach" hook.
  56 |     logoutpage = new AdminLogoutPage(page)
  57 |     await logoutpage.ERP_Logout()
  58 | })
```