// Login Page: Email - textbox, Password - textbox, Login - button, Error message - text

import { Page, Locator } from '@playwright/test';

export class LoginPage
{
    private readonly page: Page

    //variables
    private readonly txtEmailAddress: Locator
    private readonly txtPassword: Locator
    private readonly btnLogin: Locator
    private readonly txtErrorMessage: Locator

    //constructor
    constructor(page:Page){
        this.page = page
        this.txtEmailAddress = page.locator("#input-email");
        this.txtPassword = page.locator("#input-password");
        this.btnLogin = page.locator("input[type='submit']");
        this.txtErrorMessage = page.locator("div.alert-dismissible");
    }

    //Action methods
    //Set the email address in the email field
    //@param email - Email address to enter
    async setEmail(email:string){
        await this.txtEmailAddress.fill(email);
    }

    //Set the password in the password field
    //@param pwd - Password to enter
    async setPassword(password:string){
        await this.txtPassword.fill(password);
    }

    //Click the login button
    async clickLogin(){
        await this.btnLogin.click();
    }

    /* //Perform complete login action in a single method
    async login(email:string, password:string){
        this.setEmail(email);
        this.setPassword(password);
        this.clickLogin();
    } */

    //Return error msg with invalid credentails
    async getLoginErrorMessage(): Promise<string | null>{
        return (this.txtErrorMessage.textContent());
    }
}