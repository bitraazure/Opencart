/*Test Case: Account Registration

Steps: 
1. Navigate to Application URL
2. Go to 'My Account' and click 'Register'
3. Fill in registration details with random data
4. Agree to Privacy Policy and submit the form
5. Validate the confirmation message

Tags: @master @sanity @regression

*/

import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { RegistrationPage } from "../pages/RegistrationPage";
import { RandomDataUtil } from "../utils/randomDataGenerator";
import { TestConfig } from "../test.config";

let homePage: HomePage;
let registrationPage: RegistrationPage;

test.beforeEach(async ({ page }) => {
  //Navigate to application URL
  const config = new TestConfig();
  await page.goto(config.appUrl);

  homePage = new HomePage(page);
  registrationPage = new RegistrationPage(page);
});

test.afterEach(async ({ page }) => {
  await page.close();
});

test("User Registration test @master @sanity @regression", async ({ page }) => {
  //Go to 'My Account' and clicke 'Register'

  await homePage.clickMyAccount();
  await homePage.clickRegister();

  //Fill the details
  await registrationPage.setFirstName(RandomDataUtil.getFirstName());
  await registrationPage.setLastName(RandomDataUtil.getLastName());
  await registrationPage.setEmail(RandomDataUtil.getEmail());
  await registrationPage.setTelephone(RandomDataUtil.getPhoneNumber());

  const password = RandomDataUtil.getPassword();

  await registrationPage.setPassword(password);
  await registrationPage.setPasswordConfirm(password);

  await registrationPage.setPrivacyPolicy();
  await registrationPage.clickContinue();

  //Validate the confirmation message
  const confirmationMsg = await registrationPage.getConfirmationMsg();
  expect(confirmationMsg).toContain("Your Account Has Been Created!");

  await page.waitForTimeout(3000);
});
