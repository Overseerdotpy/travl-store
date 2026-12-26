import { test, expect } from '@playwright/test';
import { addBoard } from './helpers.mjs';

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

for (const hash of ['', '#shop', '#p-board', '#p-tester', '#cart', '#login']) {
  test(`no horizontal overflow on a phone: /${hash}`, async ({ page }) => {
    if (hash === '#cart') await addBoard(page);
    await page.goto('/' + hash);
    await page.waitForTimeout(700);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  });
}

test('no horizontal overflow on checkout or the configurator on a phone', async ({ page }) => {
  await addBoard(page);
  await page.goto('/#checkout');
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  await page.goto('/');
  await page.locator('#cfg').scrollIntoViewIfNeeded();
  await page.locator('input[data-cfg="layout"][value="100"]').check({ force: true });
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
});

test.describe('phone menu', () => {
  test('the header is one row: logo, menu button and cart', async ({ page }) => {
    for (const width of [320, 390, 700]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/');
      expect((await page.locator('.gb').boundingBox()).height, `width ${width}`).toBeLessThan(70);
      await expect(page.locator('.mark')).toBeVisible();
      await expect(page.locator('#menuBtn')).toBeVisible();
      await expect(page.locator('[data-nav="cart"]')).toBeVisible();
      await expect(page.locator('#navLinks')).toBeHidden();
    }
  });

  test('opens, closes with Escape or a tap outside, and closes after choosing a page', async ({ page }) => {
    await page.goto('/');
    const btn = page.locator('#menuBtn'), links = page.locator('#navLinks');
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await expect(links.locator('.nl')).toHaveText(['Shop', 'The story', 'Sound off', 'Sign in']);

    await page.keyboard.press('Escape');
    await expect(links).toBeHidden();
    await expect(btn).toBeFocused();

    await btn.click();
    await page.touchscreen.tap(195, 800);
    await expect(links).toBeHidden();

    await btn.click();
    await links.getByText('Sound off').click(); // a setting, not a page: the menu stays open
    await expect(links).toBeVisible();
    await links.getByText('Shop').click();
    await expect(page).toHaveURL(/#shop$/);
    await expect(links).toBeHidden();
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  test('wider screens keep the links in the bar, with no menu button', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    await expect(page.locator('#menuBtn')).toBeHidden();
    await expect(page.locator('#navLinks')).toBeVisible();
  });
});
