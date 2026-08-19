import { test, expect } from '@playwright/test';
const { TEST_USERNAME, TEST_PASSWORD } = process.env;

test.describe('Modul Register Wajib Retribusi', () => {
    test('insert wajib retribusi with all field input', async ({page}) => {
        await page.goto('/login');

        await expect(page.locator('#userid_field')).toBeVisible();
        await expect(page.locator('#password_field')).toBeVisible();
        await expect(page.locator('#login_button')).toBeVisible();

        await page.locator('#register').getByRole('link', {name: 'Buka Modul'}).click();
        await page.locator('#openNav').click();
        await page.locator('#page-sidebar-menu').getByRole('link', {name: 'Wajib Retribusi'}).click();
        await page.locator('#main_datatable_add_button').click();

        //Mulai pengisian
        

        

    });





});