import { expect, test } from '@playwright/test';

test('le menu burger mobile liste les sections dans l’ordre du parcours', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('.vitrine-menu summary').click();

  await expect(page.locator('.vitrine-menu-panel a')).toHaveText([
    'L’esprit EPICC',
    'À propos de Chloé',
    'Les expertises',
    'Les projets clients',
    'Contact',
  ]);
});
