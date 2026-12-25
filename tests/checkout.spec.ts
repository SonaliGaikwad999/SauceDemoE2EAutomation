
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('SauceDemo Checkout Tests', () => {

    let inventoryPage: InventoryPage;
    let cartPage: CartPage;
    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);

        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');

        await inventoryPage.addProduct('Sauce Labs Backpack');
        await inventoryPage.openCart();
        await cartPage.checkout();
    });

    test('TC01 - Verify checkout information page', async ({ page }) => {
        await expect(page).toHaveURL(/checkout-step-one.html/);

        await expect(page.locator('.title')).toHaveText(
            'Checkout: Your Information'
        );

        await expect(checkoutPage.firstName).toBeVisible();
        await expect(checkoutPage.lastName).toBeVisible();
        await expect(checkoutPage.postalCode).toBeVisible();
    });

    test('TC02 - Verify entering valid customer details', async ({ page }) => {
        await checkoutPage.enterCustomerDetails(
            'John',
            'Smith',
            '560001'
        );

        await expect(page).toHaveURL(/checkout-step-two.html/);

        await expect(page.locator('.title')).toHaveText(
            'Checkout: Overview'
        );
    });

    test('TC03 - Verify validation for empty first name', async () => {
        await checkoutPage.enterCustomerDetails(
            '',
            'Smith',
            '560001'
        );

        await expect(checkoutPage.errorMessage).toContainText(
            'First Name is required'
        );
    });

    test('TC04 - Verify validation for empty last name', async () => {
        await checkoutPage.enterCustomerDetails(
            'John',
            '',
            '560001'
        );

        await expect(checkoutPage.errorMessage).toContainText(
            'Last Name is required'
        );
    });

    test('TC05 - Verify validation for empty postal code', async () => {
        await checkoutPage.enterCustomerDetails(
            'John',
            'Smith',
            ''
        );

        await expect(checkoutPage.errorMessage).toContainText(
            'Postal Code is required'
        );
    });

    test('TC06 - Verify checkout overview details', async ({ page }) => {
        await checkoutPage.enterCustomerDetails(
            'John',
            'Smith',
            '560001'
        );

        await expect(page.locator('.cart_item')).toHaveCount(1);

        await expect(
            page.locator('.cart_item')
        ).toContainText('Sauce Labs Backpack');

        await expect(checkoutPage.subtotal).toContainText('$29.99');
    });

    test('TC07 - Verify tax calculation', async () => {
        await checkoutPage.enterCustomerDetails(
            'John',
            'Smith',
            '560001'
        );

        await expect(checkoutPage.tax).toContainText('$2.40');
    });

    test('TC08 - Verify total amount calculation', async () => {
        await checkoutPage.enterCustomerDetails(
            'John',
            'Smith',
            '560001'
        );

        await expect(checkoutPage.total).toContainText('$32.39');
    });

    test('TC09 - Verify cancel checkout navigation', async ({ page }) => {
        await checkoutPage.enterCustomerDetails(
            'John',
            'Smith',
            '560001'
        );

        await checkoutPage.cancelCheckout();

        await expect(page).toHaveURL(/inventory.html/);
    });

    test('TC10 - Verify successful order completion', async ({ page }) => {
        await checkoutPage.enterCustomerDetails(
            'John',
            'Smith',
            '560001'
        );

        await checkoutPage.finishOrder();

        await expect(page).toHaveURL(/checkout-complete.html/);

        await expect(checkoutPage.successMessage).toHaveText(
            'Thank you for your order!'
        );

        await expect(
            page.locator('.complete-text')
        ).toContainText('dispatched');
    });

});
