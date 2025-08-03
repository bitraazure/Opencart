import {Page, Locator} from '@playwright/test';

export class RegistrationPage{   

    private readonly page: Page    
    //Variables
    private readonly txtFirstName: Locator
    private readonly txtLastName: Locator
    private readonly txtEmail: Locator
    private readonly txtTelephone: Locator
    private readonly txtPassword: Locator
    private readonly txtPasswordConfirm: Locator
    private readonly chkPolicy: Locator
    private readonly btnContinue: Locator
    private readonly msgConfirmation: Locator

    //constructor
    constructor(page:Page){
        
        this.page = page;
        //Initialize locators
        this.txtFirstName = page.locator("#input-firstname")
        this.txtLastName = page.locator("#input-lastname")
        this.txtEmail = page.locator("#input-email")
        this.txtTelephone = page.locator("#input-telephone")
        this.txtPassword = page.locator("#input-password")
        this.txtPasswordConfirm = page.locator("#input-confirm")
        this.chkPolicy = page.locator("input[type='checkbox']")
        this.btnContinue = page.locator(".btn-primary")
        this.msgConfirmation = page.locator("h1:has-text('Your Account Has Been Created!')")
    }

    //action methods
    async setFirstName(fname:string): Promise<void>
    {
        await this.txtFirstName.fill(fname);
    }

    async setLastName(lname:string): Promise<void>
    {
        await this.txtLastName.fill(lname);
    }

    async setEmail(email:string): Promise<void>
    {
        await this.txtEmail.fill(email);
    }

    async setTelephone(telephone:string): Promise<void>
    {
        await this.txtTelephone.fill(telephone);
    }

    async setPassword(password:string): Promise<void>
    {
        await this.txtPassword.fill(password);
    }

    async setPasswordConfirm(password:string): Promise<void>
    {
        await this.txtPasswordConfirm.fill(password);
    }

    async setPrivacyPolicy(): Promise<void>
    {
        await this.chkPolicy.check();
    }

    async clickContinue()
    {
        await this.btnContinue.click();
    }

    async getConfirmationMsg(): Promise<string>
    {
        return await this.msgConfirmation.textContent() ?? '';
    }
}