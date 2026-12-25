
import { Page, Locator } from '@playwright/test';

export class BasePage {
    constructor(protected page: Page) {}

    async navigate(path: string = '/') {
        await this.page.goto(path);
    }

    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    async click(locator: Locator) {
        await locator.click();
    }

    async fill(locator: Locator, value: string) {
        await locator.fill(value);
    }

    async isVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }
}
