
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {

    readonly inventoryItems: Locator;
    readonly productNames: Locator;
    readonly productPrices: Locator;
    readonly cartIcon: Locator;
    readonly cartBadge: Locator;
    readonly sortDropdown: Locator;
    readonly menuButton: Locator;

    constructor(page: Page) {
        super(page);

        this.inventoryItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.menuButton = page.locator('#react-burger-menu-btn');
    }

    async addProduct(product: string) {
        const item = this.inventoryItems.filter({
            hasText: product
        });

        await item.locator('button').click();
    }

    async removeProduct(product: string) {
        const item = this.inventoryItems.filter({
            hasText: product
        });

        await item.locator('button').click();
    }

    async openCart() {
        await this.cartIcon.click();
    }

    async sortProducts(option: string) {
        await this.sortDropdown.selectOption(option);
    }

    async getProductNames(): Promise<string[]> {
        return await this.productNames.allTextContents();
    }

    async getProductPrices(): Promise<number[]> {
        const prices = await this.productPrices.allTextContents();

        return prices.map(price =>
            Number(price.replace('$', ''))
        );
    }

    async openMenu() {
        await this.menuButton.click();
    }
}
