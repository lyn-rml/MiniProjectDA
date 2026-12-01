import { test, expect } from '@playwright/test';
test('preferences, navigation and next quote survive real browser use', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('./');
  await expect(
    page.getByRole('heading', { name: 'Home', exact: true }),
  ).toBeVisible();
  const discipline = page.getByRole('button', { name: /Discipline/ });
  await discipline.click();
  await expect(discipline).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: /Coding/ }).click();
  await discipline.click();
  await page.getByRole('button', { name: 'Dark', exact: true }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: /Coding/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.getByRole('link', { name: 'View quotes' }).click();
  await expect(page).toHaveURL(/#\/quote$/);
  await expect(page.locator('.quote-meta span')).toHaveText('Coding');
  await expect(
    page.getByRole('heading', { name: 'Quotes', exact: true }),
  ).toBeFocused();
  const quote = await page.locator('blockquote').textContent();
  await page.getByRole('button', { name: 'Next quote' }).click();
  await expect(page.locator('blockquote')).not.toHaveText(quote!);
  await page.reload();
  await expect(page.locator('blockquote')).toHaveText(quote!);
  await page.getByRole('link', { name: 'Home', exact: true }).click();
  await page.goBack();
  await expect(page).toHaveURL(/#\/quote$/);
  await page.goForward();
  await expect(page).toHaveURL(/#\/home$/);
  await page.getByRole('button', { name: 'Light', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(errors).toEqual([]);
});
test('unknown route and keyboard skip link', async ({ page }) => {
  await page.goto('./#/missing');
  await expect(
    page.getByRole('heading', { name: 'Page not found' }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Back to Home' }).click();
  await page.reload();
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await expect(page).toHaveURL(/#\/home$/);
});
