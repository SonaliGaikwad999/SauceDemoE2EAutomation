
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

    readonly cartItems: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;
    readonly removeButtons: Locator;

    constructor(page: Page) {
        super(page);

        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('#checkout');
        this.continueShoppingButton = page.locator(
            '#continue-shopping'
        );

        this.removeButtons = page.locator('.cart_button');
    }

    async checkout() {
        await this.checkoutButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }

    async getCartCount(): Promise<number> {
        return await this.cartItems.count();
    }

    async removeProduct(product: string) {
        const item = this.cartItems.filter({
            hasText: product
        });

        await item.locator('button').click();
    }
}
