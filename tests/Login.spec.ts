/*Test Case: Login with valid credentials

Tags: @master @sanity @regression

step1: Navigate to the application url
step2: Navigate to Login Page via Home Page
step3: Enter valid credentias and click on Login
step4: Verify successful login by checking 'My Account' page presence 

It is required to import HomePage, LoginPage and MyAccountPage */

import { test, expect } from '@playwright/test';
import { TestConfig } from '../test.config';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { MyAccountPage } from '../pages/MyAccountPage';

let config: TestConfig;
let homePage: HomePage;
let loginPage: LoginPage;
let myAccountPage: MyAccountPage;

// This hook runs before each test
test.beforeEach(async ({page})=>{
    config = new TestConfig();  // Load config (URL, credentails)
    await page.goto(config.appUrl) // Navigate to base URL

    // Initialize page objects
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    myAccountPage = new MyAccountPage(page);
});

test("User login test @master @sanity @regression", async ({page})=>{

    //Navigate to Loing page via home page
    await homePage.clickMyAccount();
    await homePage.clickLogin();

    //Enter valid crendentails to login
    await loginPage.setEmail(config.email);
    await loginPage.setPassword(config.password);
    await loginPage.clickLogin();

    //Verify successful login by checking 'My Account' page presence
    const isLoggedin = await myAccountPage.isMyAccountPageExists();
    expect(isLoggedin).toBeTruthy();

    //Verify successful login by checking 'Logout' link presence
    const isLogout = await myAccountPage.isLogoutVisible();
    expect(isLogout).toBeTruthy();

})