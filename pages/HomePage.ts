//Home Page: My Account link, Register link, Login link, Search textbox, Search button

import {Page, Locator} from '@playwright/test';

export class HomePage
{
    private readonly page: Page;
//locators    
    private readonly lnkMyAccount: Locator;
    private readonly lnkRegister: Locator;
    private readonly lnkLogin: Locator;
    private readonly txtSearchBox: Locator;
    private readonly btnSearch: Locator;

//constructor
constructor(page: Page){
    this.page = page;
    this.lnkMyAccount = page.locator("span:has-text('My Account')");
    this.lnkRegister = page.locator("#top-links a:has-text('Register')");
    this.lnkLogin = page.locator("a:has-text('Login')");
    this.txtSearchBox = page.getByPlaceholder("Search");
    this.btnSearch = page.locator(".btn-default");
}

//actions methods

//Check if HomePage exists
async isHomePageExists(){
    const title:string = await this.page.title(); //title() => it returns the title of the page
    if(title)
    {
        return true;
    }
    return false;
}

//Click "My Account" link
async clickMyAccount(){
    try{
        await this.lnkMyAccount.click();
    } catch (error){
        console.log(`Exception occured while clicking 'My Account': ${error}`);
        throw error;
    }
}

//Click "Register" link
async clickRegister(){
    try{
        await this.lnkRegister.click();
    } catch (error){
        console.log(`Exception occured while clicking 'Register': ${error}`);
        throw error;
    }
}

//Click "Login" link
async clickLogin(){
    try{
        await this.lnkLogin.click();
    } catch (error){
        console.log(`Exception occured while clicking 'Login': ${error}`);
        throw error;
    }
}

//Enter product name in the search box
async enterProductName(pName:string){
    try{
        await this.txtSearchBox.fill(pName);
    } catch (error){
        console.log(`Exception occured while entering product name: ${error}`);
        throw error;
    }
}

//Click "Search" button
async clickSearch(){
    try{
        await this.btnSearch.click();
    } catch (error){
        console.log(`Exception occured while clicking 'Search': ${error}`);
        throw error;
    }
}

}