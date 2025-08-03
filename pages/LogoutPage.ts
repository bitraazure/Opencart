//Logout Page: Continue - button, Logout - text

import { Page, Locator } from '@playwright/test';
import { HomePage } from './HomePage';

export class LogoutPage
{
    private readonly page: Page
    private readonly txtLogout: Locator
    private readonly btnContinue: Locator

    //constructor
    constructor(page: Page){

        this.page = page
        //Locator for 'Account Logout' text
        this.txtLogout = page.locator("h1:has-text('Account Logout')");
        //Locator for 'Continue' button
        this.btnContinue = page.locator(".btn-primary");    
    }

    //Action methods:
    //Returns a text 'Account Logout'
    async getTxtLogout(): Promise<string | null>{
        return (this.txtLogout.textContent());
    }

    //Verify if 'Continue' button is visible
    async isContinueButtonVisible(): Promise<boolean>{
        return (await this.btnContinue.isVisible());
    }

    //Click the 'Continue' button after Logout
    async clickContinue(): Promise<HomePage>{
        await this.btnContinue.click();
        return new HomePage(this.page);
    }   

}