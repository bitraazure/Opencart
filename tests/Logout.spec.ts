/*
Test Case: Logout

Tags: @master @regression

Steps:
1. Navigate to the application URL
2. Go to Login page from Home Page
3. Login with valid credentials
4. Verify 'My Account' page
5. Click on 'Logout' link
6. Click on 'Continue' button
7. Verify user is redirected to Home page
*/

import { test, expect } from '@playwright/test';
import { TestConfig } from '../test.config';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { MyAccountPage } from '../pages/MyAccountPage';
import { LogoutPage } from '../pages/LogoutPage';

// Declare shared varaibles
let config: TestConfig;
let homePage: HomePage;
let loginPage: LoginPage;
let myAccountPage: MyAccountPage;
let logoutPage: LogoutPage;

// Setup 'beforeEach' test
test.beforeEach(async({page})=>{
    config = new TestConfig(); // Load test.config.ts
    await page.goto(config.appUrl); //Step 1. Navigate to the application URL

    // Initialize page objects
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    myAccountPage = new MyAccountPage(page);
    //logoutPage = new LogoutPage(page);
})

//Optional cleanup after each test
test.afterEach(async ({page})=>{
    await page.close(); //Close the browser tab (helps keep tests clean)
});

test("User logout test @master @regression", async ({page})=>{
    //Navigate to login page
    await homePage.clickMyAccount(); 
    await homePage.clickLogin();

    //Perform login using valid credentials
    await loginPage.setEmail(config.email);
    await loginPage.setPassword(config.password);
    await loginPage.clickLogin();

    //Step 4: Verify successful login
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();

    //Step 5: Click on Logout which returns LogoutPage instance
    logoutPage = await myAccountPage.clickLogout();

    //Step 6: Verify 'Continue' button is visible before clicking
    expect(await logoutPage.isContinueButtonVisible()).toBe(true);

    //Step 7: Click 'Continue' and verify redirection to HomePage
    homePage = await logoutPage.clickContinue();
    expect(await homePage.isHomePageExists()).toBe(true)
})

