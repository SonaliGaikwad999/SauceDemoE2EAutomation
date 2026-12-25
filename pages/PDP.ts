
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {

    readonly productName: Locator;
    readonly productDescription: Locator;
    readonly productPrice: Locator;
    readonly addToCartButton: Locator;
    readonly removeButton: Locator;
    readonly backButton: Locator;

    constructor(page: Page) {
        super(page);

        this.productName = page.locator('.inventory_details_name');
        this.productDescription = page.locator('.inventory_details_desc');
        this.productPrice = page.locator('.inventory_details_price');

        this.addToCartButton = page.locator(
            'button[data-test^="add-to-cart"]'
        );

        this.removeButton = page.locator(
            'button[data-test^="remove"]'
        );

        this.backButton = page.locator(
            '[data-test="back-to-products"]'
        );
    }

    async addProductToCart() {
        await this.addToCartButton.click();
    }

    async removeProductFromCart() {
        await this.removeButton.click();
    }

    async goBackToInventory() {
        await this.backButton.click();
    }
}
