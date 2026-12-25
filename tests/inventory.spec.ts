
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('SauceDemo Inventory Tests', () => {

    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);

        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');

        await expect(page).toHaveURL(/inventory.html/);
    });

    test('TC01 - Verify inventory page is displayed', async ({ page }) => {
        await expect(page.locator('.title')).toHaveText('Products');
        await expect(inventoryPage.inventoryItems.first()).toBeVisible();
    });

    test('TC02 - Verify all six products are displayed', async () => {
        await expect(inventoryPage.inventoryItems).toHaveCount(6);
    });

    test('TC03 - Verify product names are displayed', async () => {
        const names = await inventoryPage.getProductNames();

        expect(names).toContain('Sauce Labs Backpack');
        expect(names).toContain('Sauce Labs Bike Light');
        expect(names.length).toBe(6);
    });

    test('TC04 - Verify product prices are displayed', async () => {
        const prices = await inventoryPage.getProductPrices();

        expect(prices.length).toBe(6);
        expect(prices.every(price => price > 0)).toBeTruthy();
    });

    test('TC05 - Verify sorting products from A to Z', async () => {
        await inventoryPage.sortProducts('az');

        const names = await inventoryPage.getProductNames();
        const sortedNames = [...names].sort((a, b) =>
            a.localeCompare(b)
        );

        expect(names).toEqual(sortedNames);
    });

    test('TC06 - Verify sorting products from Z to A', async () => {
        await inventoryPage.sortProducts('za');

        const names = await inventoryPage.getProductNames();
        const sortedNames = [...names].sort((a, b) =>
            b.localeCompare(a)
        );

        expect(names).toEqual(sortedNames);
    });

    test('TC07 - Verify sorting products by price low to high', async () => {
        await inventoryPage.sortProducts('lohi');

        const prices = await inventoryPage.getProductPrices();
        const sortedPrices = [...prices].sort((a, b) => a - b);

        expect(prices).toEqual(sortedPrices);
    });

    test('TC08 - Verify sorting products by price high to low', async () => {
        await inventoryPage.sortProducts('hilo');

        const prices = await inventoryPage.getProductPrices();
        const sortedPrices = [...prices].sort((a, b) => b - a);

        expect(prices).toEqual(sortedPrices);
    });

    test('TC09 - Verify adding a product to cart', async ({ page }) => {
        await inventoryPage.addProduct('Sauce Labs Backpack');

        await expect(inventoryPage.cartBadge).toHaveText('1');

        await expect(
            inventoryPage.inventoryItems
                .filter({ hasText: 'Sauce Labs Backpack' })
                .locator('button')
        ).toHaveText('Remove');

        await expect(page.locator('.shopping_cart_link')).toBeVisible();
    });

    test('TC10 - Verify removing a product from cart', async () => {
        await inventoryPage.addProduct('Sauce Labs Backpack');

        await inventoryPage.removeProduct('Sauce Labs Backpack');

        await expect(inventoryPage.cartBadge).toHaveCount(0);
    });

    test('TC11 - Verify product details navigation', async ({ page }) => {
        await page.locator('.inventory_item_name').first().click();

        await expect(page).toHaveURL(/inventory-item.html/);

        await expect(
            page.locator('.inventory_details_name')
        ).toBeVisible();

        await expect(
            page.locator('.inventory_details_price')
        ).toBeVisible();
    });

});
