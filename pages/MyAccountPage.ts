//MyAccount Page - My Account Text, My Account option, Logout option

import { Page, Locator } from '@playwright/test';
import { LogoutPage } from './LogoutPage';

export class MyAccountPage{
    private readonly page: Page
    private readonly msgHeading: Locator
    private readonly lnkLogout: Locator

constructor(page:Page){

    //Locator for 'My Account' text
    //Locator for 'Logout' link
    this.page = page;
    this.msgHeading = page.locator('#content h2:has-text("My Account")');
    this.lnkLogout = page.locator("#top-links a[href*='logout']");
    }

    //Action methods
    //Verify if Logout link is visible
    async isLogoutVisible(): Promise<boolean> {
    try {
        // Click on top-right "My Account" menu to reveal the dropdown
        const accountMenu = this.page.locator("a[title='My Account']");
        await accountMenu.click();
        await this.page.waitForTimeout(200);

        // Wait until Logout link is visible
        await this.lnkLogout.waitFor({ state: 'visible', timeout: 5000 });

        return await this.lnkLogout.isVisible();
        } catch (error) {
        console.error("Logout link not visible:", error);
        return false;
        }
    }

    //Verify if My Account page is displayed
    async isMyAccountPageExists():Promise<boolean>{
        try{
            const isVisible = await this.msgHeading.isVisible();
            return isVisible;
        }catch (error){
            console.log(`Error on My Account page is ${error}`)
        } return false;
    }

    //Alternate method to return page exists using title
    async getPageTitle(): Promise<string>
    {
        return (await this.page.title())
    }

    //Click on Logout link
    async clickLogout(): Promise<LogoutPage>
    {
        const accountMenu = this.page.locator("a[title='My Account']");
        await accountMenu.click();
        await this.lnkLogout.click();
        return new LogoutPage(this.page);
    }
    
}
