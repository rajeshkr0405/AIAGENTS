import { test, expect, Page } from '@playwright/test';

test.describe('Rahul Shetty Academy Tests', () => {
    test('should login, add iPhone X to cart and checkout', async ({ page }: { page: Page }) => {
        // Navigate to the login page and login
        await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
        await page.locator('#username').fill('rahulshettyacademy');
        await page.locator('#password').fill('learning');
        await page.locator('#signInBtn').click();
        await expect(page).toHaveURL(/.*shop/);

        // Add iPhone X to cart
        const cards = await page.locator('.card');
        for (let i = 0; i < await cards.count(); i++) {
            const cardTitle = await cards.nth(i).locator('.card-title').textContent();
            if (cardTitle && cardTitle.includes('iphone X')) {
                await cards.nth(i).locator('button').click();
                break;
            }
        }

        // Verify cart badge shows 1 item
        const cartBadge = await page.locator('#navbarResponsive li a.nav-link.btn-primary');
        await expect(cartBadge).toContainText('1');

        // Navigate to cart page
        await cartBadge.click();

        // Verify iPhone X is in cart
        const productInCart = await page.locator('h4.media-heading a').textContent();
        expect(productInCart).toContain('iphone X');

        // Click Checkout button
        await page.locator('button.btn-success').click();

        // Fill delivery location
        await page.locator('input[type="text"]').fill('India');

        // Accept terms and purchase
        await page.locator('.checkbox label').click();
        await page.locator('input[type="submit"]').click();

        // Verify success message
        const successMessage = await page.locator('.alert-success').textContent();
        expect(successMessage).toContain('Success!');
    });
});