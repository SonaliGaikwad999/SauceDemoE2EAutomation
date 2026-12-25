
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('SauceDemo End-to-End Tests', () => {

    test('TC01 - Verify complete shopping and checkout journey', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        // Step 1: Navigate to SauceDemo
        await loginPage.navigate();

        await expect(loginPage.loginButton).toBeVisible();

        // Step 2: Login
        await loginPage.login('standard_user', 'secret_sauce');

        await expect(page).toHaveURL(/inventory.html/);

        // Step 3: Verify inventory
        await expect(inventoryPage.inventoryItems).toHaveCount(6);

        // Step 4: Add products to cart
        await inventoryPage.addProduct('Sauce Labs Backpack');
        await inventoryPage.addProduct('Sauce Labs Bike Light');

        await expect(inventoryPage.cartBadge).toHaveText('2');

        // Step 5: Open shopping cart
        await inventoryPage.openCart();

        await expect(page).toHaveURL(/cart.html/);
        await expect(cartPage.cartItems).toHaveCount(2);

        // Step 6: Verify cart products
        await expect(
            cartPage.cartItems.filter({ hasText: 'Sauce Labs Backpack' })
        ).toContainText('Sauce Labs Backpack');

        await expect(
            cartPage.cartItems.filter({ hasText: 'Sauce Labs Bike Light' })
        ).toContainText('Sauce Labs Bike Light');

        // Step 7: Proceed to checkout
        await cartPage.checkout();

        await expect(page).toHaveURL(/checkout-step-one.html/);

        // Step 8: Enter customer information
        await checkoutPage.enterCustomerDetails(
            'John',
            'Smith',
            '560001'
        );

        await expect(page).toHaveURL(/checkout-step-two.html/);

        // Step 9: Verify order summary
        await expect(page.locator('.cart_item')).toHaveCount(2);
        await expect(checkoutPage.subtotal).toBeVisible();
        await expect(checkoutPage.tax).toBeVisible();
        await expect(checkoutPage.total).toBeVisible();

        // Step 10: Finish order
        await checkoutPage.finishOrder();

        // Step 11: Verify successful order
        await expect(page).toHaveURL(/checkout-complete.html/);

        await expect(checkoutPage.successMessage).toHaveText(
            'Thank you for your order!'
        );

        await expect(
            page.locator('.pony_express')
        ).toBeVisible();

    });

    test('TC02 - Verify user can continue shopping after adding product', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');

        await inventoryPage.addProduct('Sauce Labs Backpack');

        await inventoryPage.openCart();

        await cartPage.continueShopping();

        await expect(page).toHaveURL(/inventory.html/);

        await expect(inventoryPage.cartBadge).toHaveText('1');

    });

});
