import { expect, test } from '@playwright/test';

test('layout image still loads after client-side navigation and a resize', async ({ page }) => {
	// start narrow, so the browser picks `narrow.svg`
	await page.setViewportSize({ width: 500, height: 600 });
	await page.goto('/');

	const img = page.locator('picture img');
	await expect(img).toHaveJSProperty('currentSrc', new URL('/narrow.svg', page.url()).href);

	// the readout appears once the app has hydrated
	await expect(page.locator('#readout')).toContainText('page URL');

	// navigate on the client
	await page.getByRole('link', { name: '/a/b' }).click();
	await expect(page.locator('h1')).toHaveText('/a/b');

	// widen the viewport, so the browser switches to `wide.svg`
	await page.setViewportSize({ width: 1000, height: 600 });

	await expect(img).toHaveJSProperty('currentSrc', new URL('/wide.svg', page.url()).href);
});
