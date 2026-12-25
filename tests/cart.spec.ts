
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('SauceDemo Cart Tests', () => {

    let inventoryPage: InventoryPage;
    let cartPage: CartPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);

        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');
    });

    test('TC01 - Verify navigation to cart page', async ({ page }) => {
        await inventoryPage.openCart();

        await expect(page).toHaveURL(/cart.html/);
        await expect(page.locator('.title')).toHaveText('Your Cart');
    });

    test('TC02 - Verify cart is empty initially', async () => {
        await inventoryPage.openCart();

        await expect(cartPage.cartItems).toHaveCount(0);
    });

    test('TC03 - Verify adding one product to cart', async () => {
        await inventoryPage.addProduct('Sauce Labs Backpack');
        await inventoryPage.openCart();

        await expect(cartPage.cartItems).toHaveCount(1);

        await expect(cartPage.cartItems).toContainText(
            'Sauce Labs Backpack'
        );
    });

    test('TC04 - Verify adding multiple products to cart', async () => {
        await inventoryPage.addProduct('Sauce Labs Backpack');
        await inventoryPage.addProduct('Sauce Labs Bike Light');
        await inventoryPage.addProduct('Sauce Labs Bolt T-Shirt');

        await inventoryPage.openCart();

        await expect(cartPage.cartItems).toHaveCount(3);
    });

    test('TC05 - Verify product name and price in cart', async () => {
        await inventoryPage.addProduct('Sauce Labs Backpack');
        await inventoryPage.openCart();

        const cartItem = cartPage.cartItems.filter({
            hasText: 'Sauce Labs Backpack'
        });

        await expect(
            cartItem.locator('.inventory_item_name')
        ).toHaveText('Sauce Labs Backpack');

        await expect(
            cartItem.locator('.inventory_item_price')
        ).toHaveText('$29.99');
    });

    test('TC06 - Verify removing a product from cart', async () => {
        await inventoryPage.addProduct('Sauce Labs Backpack');
        await inventoryPage.openCart();

        await cartPage.removeProduct('Sauce Labs Backpack');

        await expect(cartPage.cartItems).toHaveCount(0);
    });

    test('TC07 - Verify cart badge count for multiple products', async () => {
        await inventoryPage.addProduct('Sauce Labs Backpack');
        await inventoryPage.addProduct('Sauce Labs Bike Light');

        await expect(inventoryPage.cartBadge).toHaveText('2');
    });

    test('TC08 - Verify cart badge updates after removing product', async () => {
        await inventoryPage.addProduct('Sauce Labs Backpack');
        await inventoryPage.addProduct('Sauce Labs Bike Light');

        await inventoryPage.removeProduct('Sauce Labs Backpack');

        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('TC09 - Verify continue shopping navigation', async ({ page }) => {
        await inventoryPage.openCart();

        await cartPage.continueShopping();

        await expect(page).toHaveURL(/inventory.html/);
    });

    test('TC10 - Verify checkout button navigation', async ({ page }) => {
        await inventoryPage.addProduct('Sauce Labs Backpack');
        await inventoryPage.openCart();

        await cartPage.checkout();

        await expect(page).toHaveURL(/checkout-step-one.html/);
        await expect(page.locator('.title')).toHaveText(
            'Checkout: Your Information'
        );
    });

});
