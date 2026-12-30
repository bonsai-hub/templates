import { expect, test } from '@playwright/test';
import { __Entite__Page } from './__entite__.page';

test('la page affiche son titre', async ({ page }) => {
  const entitePage = new __Entite__Page(page);

  await entitePage.goto();

  await expect(entitePage.heading).toBeVisible();
});
