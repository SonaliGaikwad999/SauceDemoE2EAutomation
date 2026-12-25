
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {

    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly postalCode: Locator;

    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly cancelButton: Locator;

    readonly errorMessage: Locator;

    readonly subtotal: Locator;
    readonly tax: Locator;
    readonly total: Locator;

    readonly successMessage: Locator;

    constructor(page: Page) {
        super(page);

        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');

        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator('#finish');
        this.cancelButton = page.locator('#cancel');

        this.errorMessage = page.locator('[data-test="error"]');

        this.subtotal = page.locator('.summary_subtotal_label');
        this.tax = page.locator('.summary_tax_label');
        this.total = page.locator('.summary_total_label');

        this.successMessage = page.locator('.complete-header');
    }

    async enterCustomerDetails(
        first: string,
        last: string,
        postal: string
    ) {
        await this.firstName.fill(first);
        await this.lastName.fill(last);
        await this.postalCode.fill(postal);

        await this.continueButton.click();
    }

    async finishOrder() {
        await this.finishButton.click();
    }

    async cancelCheckout() {
        await this.cancelButton.click();
    }

    async getOrderTotal(): Promise<string> {
        return (await this.total.textContent()) ?? '';
    }
}
