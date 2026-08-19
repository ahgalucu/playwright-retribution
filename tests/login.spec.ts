import { test, expect } from '@playwright/test';

const { TEST_USERNAME, TEST_PASSWORD } = process.env;

test.describe('Normal login (OIDC disabled)', () => {
    test('shows password form when OIDC is disabled', async ({ page }) => {
        await page.goto('/login');

        await expect(page.locator('#userid_field')).toBeVisible();
        await expect(page.locator('#password_field')).toBeVisible();
        await expect(page.locator('#login_button')).toBeVisible();
    });

    test('logs in successfully with valid credentials', async ({ page }) => {
        await page.goto('/login');

        await page.fill('#userid_field', TEST_USERNAME);
        await page.fill('#password_field', TEST_PASSWORD);
        await page.locator('#login_button').click();

        // JS performs window.location.replace(result.data) — wait to leave the login page
        await page.waitForURL(
            (url) => !url.pathname.startsWith('/login'),
            { timeout: 15_000 }
        );

        // Confirm we are no longer on the login form
        expect(page.url()).not.toContain('/login');
    });

    test('shows error message with invalid credentials', async ({ page }) => {
        await page.goto('/login');

        await page.fill('#userid_field', TEST_USERNAME);
        await page.fill('#password_field', 'wrong-password');
        await page.locator('#login_button').click();

        // Server returns an HTTP error → generic login exception message is shown
        await expect(page.getByText(/exception occured while trying to login/i)).toBeVisible({ timeout: 10_000 });

        // Confirm we never left the login page
        expect(page.url()).toContain('/login');
    });
});
