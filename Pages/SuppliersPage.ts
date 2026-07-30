import { expect, Locator, Page } from "@playwright/test";

export class SuppliersPage{
    readonly page:Page
    readonly clickSuppliers: Locator
    readonly clickAddIcon :Locator
    readonly supplierNumber :Locator
    readonly fillSupplierName :Locator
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
     webtable : Locator

constructor(page:Page)
{
    this.page= page
    this.clickSuppliers = page.locator('#mi_a_suppliers')
    this.clickAddIcon = page.locator("span[data-caption='Add']").first()
    this.supplierNumber = page.locator('#x_Supplier_Number')
    this.fillSupplierName = page.locator('#x_Supplier_Name')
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
    this.webtable = page.locator("table.table.ewTable>tbody>tr:nth-child(1)>td:nth-child(6)>div>span>span")

}
//method for add supplier deatils
async fillSupplierDeatils(sname:string,saddress:string,scity:string,scountry:string,
    scperson:string,spnumber:string,semail:string,sMobile:string,sNotes:string)
{
  await this.clickSuppliers.waitFor()
 await this.clickSuppliers.click()
 await this.clickAddIcon.waitFor()
 await this.clickAddIcon.click()
await this.supplierNumber.waitFor()
 //capture supplier number
 const Exp_Num =await this.supplierNumber.inputValue()
await  this.fillSupplierName.fill(sname)
 await this.fillAddress.fill(saddress)
await  this.fillCity.fill(scity)
await  this.fillCountry.fill(scountry)
await this.fillcontactPerson.fill(scperson)
 await this.fillphonenumber.fill(spnumber)
await  this.fillemail.fill(semail)
await  this.fillMobileNumber.fill(sMobile)
await  this.fillNotes.fill(sNotes)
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
//  //capture supplier number 
//  const Act_Num = await this.webtable.textContent()
//  if(Act_Num?.match(Exp_Num))
//  {
//     console.log(`Supplier Number Record Found in Table ${Exp_Num}  ${Act_Num}`)
//  }
//  else{
//     console.log(`Supplier Number Record Not Found in Table ${Exp_Num}  ${Act_Num}`)
//  }
// Capture supplier number from web table
const Act_Num = (await this.webtable.textContent())?.trim();

// Assert the supplier number is displayed
expect(Act_Num).toContain(Exp_Num);

// Optional success message
console.log(`Supplier Number Record Found in Table: Expected=${Exp_Num}, Actual=${Act_Num}`);
}

}