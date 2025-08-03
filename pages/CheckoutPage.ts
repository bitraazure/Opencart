import {test, expect, Locator, Page} from '@playwright/test';

export class CheckoutPage{

    private readonly page: Page

    private readonly radioGuest: Locator
    private readonly btnContinue: Locator
    private readonly txtFirstName: Locator
    private readonly txtLastName: Locator
    private readonly txtAddress1: Locator
    private readonly txtAddress2: Locator
    private readonly txtCity: Locator
    private readonly txtPin: Locator
    private readonly drpCountry: Locator
    private readonly drpState: Locator
    private readonly btnContinueBillingAddress: Locator
    private readonly btnContinueDeliveryAddress: Locator
    private readonly txtDelieryMethod: Locator
    private readonly btnContinueShippingAddress: Locator
    private readonly chkboxTerms: Locator
    private readonly btnContinuePaymentMethod: Locator
    private readonly lblTotalPrice: Locator
    private readonly btnConfirmOder: Locator
    private readonly lblOrderConfirmMessage: Locator

    constructor(page: Page)
        {
            this.radioGuest = page.locator("")
            this.btnContinue = page.locator("")
            this.txtFirstName = page.locator("")
            this.txtLastName = page.locator("")
            this.txtAddress1 = page.locator("")
            this.txtAddress2 = page.locator("")
            this.txtCity = page.locator("")
            this.txtPin = page.locator("")
        }

}