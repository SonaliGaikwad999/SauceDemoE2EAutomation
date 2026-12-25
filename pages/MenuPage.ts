
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class MenuPage extends BasePage {

    readonly menuButton: Locator;
    readonly logoutButton: Locator;
    readonly resetButton: Locator;
    readonly allItemsButton: Locator;
    readonly aboutButton: Locator;
    readonly closeButton: Locator;

    constructor(page: Page) {
        super(page);

        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutButton = page.locator('#logout_sidebar_link');
        this.resetButton = page.locator('#reset_sidebar_link');
        this.allItemsButton = page.locator('#inventory_sidebar_link');
        this.aboutButton = page.locator('#about_sidebar_link');
        this.closeButton = page.locator('#react-burger-cross-btn');
    }

    async openMenu() {
        await this.menuButton.click();
    }

    async logout() {
        await this.logoutButton.click();
    }

    async resetAppState() {
        await this.resetButton.click();
    }

    async navigateToAllItems() {
        await this.allItemsButton.click();
    }

    async navigateToAbout() {
        await this.aboutButton.click();
    }

    async closeMenu() {
        await this.closeButton.click();
    }
}
