import { test, expect } from '@playwright/test';

const pages = [
  { path: '/', name: 'home' },
  { path: '/tour', name: 'tour' },
  { path: '/podcasts', name: 'podcasts' },
  { path: '/about', name: 'about' },
  { path: '/contact', name: 'contact' },
  { path: '/not-a-real-page', name: '404' },
];

test.describe('Visual page verification', () => {
  for (const page of pages) {
    test(`${page.name} page loads correctly`, async ({ page: browserPage }) => {
      const response = await browserPage.goto(page.path);

      // Check page loads (200 for normal pages, 404 for not-found)
      if (page.name === '404') {
        expect(response?.status()).toBe(404);
      } else {
        expect(response?.status()).toBe(200);
      }

      // Wait for content to load
      await browserPage.waitForLoadState('networkidle');

      // Take full-page screenshot
      await browserPage.screenshot({
        path: `screenshots/${page.name}.png`,
        fullPage: true
      });

      // Basic visibility checks
      await expect(browserPage.locator('header')).toBeVisible();
      await expect(browserPage.locator('footer')).toBeVisible();
    });
  }

  test('header navigation works', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Check nav links exist
    await expect(page.getByRole('link', { name: 'Tour' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Podcasts' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'About' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
  });

  test('homepage has key sections', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Hero section
    await expect(page.locator('text=Michael Ridley').first()).toBeVisible();

    // Tour preview should show dates
    await expect(page.locator('text=See Me Live').first()).toBeVisible();

    // Newsletter section
    await expect(page.locator('text=Join').first()).toBeVisible();
  });
});
