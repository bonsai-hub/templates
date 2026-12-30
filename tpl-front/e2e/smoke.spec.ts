import { expect, test } from '@playwright/test';

test('la page d’accueil affiche un titre', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
