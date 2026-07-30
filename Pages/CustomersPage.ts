import { Locator, Page } from "@playwright/test"
export class CustomersPage{
        readonly page:Page
        readonly clickCustomers: Locator
        readonly clickAddIcon :Locator
        readonly customerNumber :Locator
        readonly fillcustomerName :Locator
        readonly fillAddress :Locator
        readonly fillCity :Locator
        readonly fillCountry: Locator
        readonly fillcontactPerson :Locator
        readonly fillphonenumber: Locator
        readonly fillemail :Locator
        readonly fillMobileNumber :Locator
        readonly fillNotes : Locator
        readonly clickAddBtn : Locator
        readonly clickConfirmOk: Locator
        readonly clickAlertOk : Locator
        readonly clickSearchPanel : Locator
        readonly fillSearchText : Locator
        readonly clicksearchBtn : Locator
        readonly webtable : Locator
    
    constructor(page:Page)
    {
        this.page= page
        this.clickCustomers = page.locator('#mi_a_customers')
        this.clickAddIcon = page.locator("span[data-caption='Add']").first()
        this.customerNumber = page.locator('#x_Customer_Number')
        this.fillcustomerName = page.locator('#x_Customer_Name')
        this.fillAddress = page.locator('#x_Address')
        this.fillCity = page.locator('#x_City')
        this.fillCountry = page.locator('#x_Country')
        this.fillcontactPerson = page.locator('#x_Contact_Person')
        this.fillphonenumber = page.locator('#x_Phone_Number')
        this.fillemail = page.locator('#x__Email')
        this.fillMobileNumber = page.locator('#x_Mobile_Number')
        this.fillNotes = page.locator('#x_Notes')
        this.clickAddBtn = page.locator('#btnAction')
        this.clickConfirmOk = page.getByText('OK!',{exact:true})
        this.clickAlertOk = page.locator("button.ajs-button.btn.btn-primary")
        this.clickSearchPanel = page.locator("span[data-caption='Search']")
        this.fillSearchText = page.locator('#psearch')
        this.clicksearchBtn = page.locator('#btnsubmit')
        this.webtable = page.locator("table.table.ewTable>tbody>tr:nth-child(1)>td:nth-child(5)>div>span>span")
    
    }
    //method for add customer deatils
    async fillCustomerDeatils(cname:string,caddress:string,ccity:string,ccountry:string,
        ccperson:string,cpnumber:string,cemail:string,cMobile:string,cNotes:string)
    {
      await this.clickCustomers.waitFor()
     await this.clickCustomers.click()
     await this.clickAddIcon.waitFor()
     await this.clickAddIcon.click()
    await this.customerNumber.waitFor()
     //capture supplier number
     const Exp_Num =await this.customerNumber.inputValue()
    await  this.fillcustomerName.fill(cname)
     await this.fillAddress.fill(caddress)
    await  this.fillCity.fill(ccity)
    await  this.fillCountry.fill(ccountry)
    await this.fillcontactPerson.fill(ccperson)
     await this.fillphonenumber.fill(cpnumber)
    await  this.fillemail.fill(cemail)
    await  this.fillMobileNumber.fill(cMobile)
    await  this.fillNotes.fill(cNotes)
     await this.clickAddBtn.click()
    await this.clickConfirmOk.waitFor()
     await this.clickConfirmOk.click()
    await this.clickAlertOk.waitFor()
    await this.clickAlertOk.click()
     if(!this.fillSearchText.isVisible())
        await this.clickSearchPanel.waitFor()
         //click search panel
     await  this.clickSearchPanel.click()
     await  this.fillSearchText.clear()
     await  this.fillSearchText.fill(Exp_Num)
     await this.clicksearchBtn.click()
     //capture supplier number 
     const Act_Num = await this.webtable.textContent()
     if(Act_Num?.match(Exp_Num))
     {
        console.log(`Customer Number Record Found in Table ${Exp_Num}  ${Act_Num}`)
     }
     else{
        console.log(`Customer Number Record Not Found in Table ${Exp_Num}  ${Act_Num}`)
     }
    
    }
}