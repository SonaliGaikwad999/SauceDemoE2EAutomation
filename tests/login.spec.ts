
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

import loginData from '../test-data/loginUsers-data.json';

test.describe('SauceDemo Login Tests', () => {

    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        await loginPage.navigate();

    });

    test('TC01 - Verify login page is displayed', async ({ page }) => {

        await expect(page).toHaveURL(
            'https://www.saucedemo.com/'
        );

        await expect(loginPage.username).toBeVisible();

        await expect(loginPage.password).toBeVisible();

        await expect(loginPage.loginButton).toBeVisible();

    });

    test('TC02 - Verify successful login with standard user', async ({ page }) => {

        await loginPage.login(
            loginData.validUser.username,
            loginData.validUser.password
        );

        await expect(page).toHaveURL(/inventory.html/);

        await expect(page.locator('.title')).toHaveText('Products');

    });

    test('TC03 - Verify login with invalid credentials', async () => {

        await loginPage.login(
            loginData.invalidUser.username,
            loginData.invalidUser.password
        );

        await expect(loginPage.errorMessage).toBeVisible();

        await expect(loginPage.errorMessage).toContainText(
            'Username and password do not match'
        );

    });

    test('TC04 - Verify locked out user cannot login', async () => {

        await loginPage.login(
            loginData.lockedUser.username,
            loginData.lockedUser.password
        );

        await expect(loginPage.errorMessage).toBeVisible();

        await expect(loginPage.errorMessage).toContainText(
            'Sorry, this user has been locked out'
        );

    });

    test('TC05 - Verify login with empty username', async () => {

        await loginPage.login(
            '',
            loginData.validUser.password
        );

        await expect(loginPage.errorMessage).toContainText(
            'Username is required'
        );

    });

    test('TC06 - Verify login with empty password', async () => {

        await loginPage.login(
            loginData.validUser.username,
            ''
        );

        await expect(loginPage.errorMessage).toContainText(
            'Password is required'
        );

    });
    test('TC07 - Verify login with both fields empty', async () => {

        await loginPage.login('', '');

        await expect(loginPage.errorMessage).toContainText(
            'Username is required'
        );

    });
   

});
