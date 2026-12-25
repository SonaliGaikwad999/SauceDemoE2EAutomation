
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { MenuPage } from '../pages/MenuPage';

test.describe('SauceDemo Navigation Tests', () => {

    let inventoryPage: InventoryPage;
    let menuPage: MenuPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);

        inventoryPage = new InventoryPage(page);
        menuPage = new MenuPage(page);

        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');
    });

    test('TC01 - Verify hamburger menu opens', async () => {
        await menuPage.openMenu();

        await expect(menuPage.logoutButton).toBeVisible();
        await expect(menuPage.allItemsButton).toBeVisible();
        await expect(menuPage.aboutButton).toBeVisible();
    });

    test('TC02 - Verify hamburger menu closes', async () => {
        await menuPage.openMenu();

        await expect(menuPage.logoutButton).toBeVisible();

        await menuPage.closeMenu();

        await expect(menuPage.logoutButton).toBeHidden();
    });

    test('TC03 - Verify All Items navigation', async ({ page }) => {
        await menuPage.openMenu();

        await menuPage.navigateToAllItems();

        await expect(page).toHaveURL(/inventory.html/);
        await expect(page.locator('.title')).toHaveText('Products');
    });

    test('TC04 - Verify logout functionality', async ({ page }) => {
        await menuPage.openMenu();

        await menuPage.logout();

        await expect(page).toHaveURL('https://www.saucedemo.com/');

        await expect(page.locator('#login-button')).toBeVisible();
    });

    test('TC05 - Verify reset app state functionality', async () => {
        await inventoryPage.addProduct('Sauce Labs Backpack');

        await expect(inventoryPage.cartBadge).toHaveText('1');

        await menuPage.openMenu();

        await menuPage.resetAppState();

        await expect(inventoryPage.cartBadge).toHaveCount(0);
    });

    test('TC06 - Verify About link destination', async () => {
        await menuPage.openMenu();

        await expect(menuPage.aboutButton).toHaveAttribute(
            'href',
            'https://saucelabs.com/'
        );
    });

    test('TC07 - Verify shopping cart navigation', async ({ page }) => {
        await inventoryPage.openCart();

        await expect(page).toHaveURL(/cart.html/);

        await expect(page.locator('.title')).toHaveText('Your Cart');
    });

    test('TC08 - Verify back to products navigation', async ({ page }) => {
        await page.locator('.inventory_item_name').first().click();

        await expect(page).toHaveURL(/inventory-item.html/);

        await page.locator('[data-test="back-to-products"]').click();

        await expect(page).toHaveURL(/inventory.html/);

        await expect(page.locator('.title')).toHaveText('Products');
    });

});
