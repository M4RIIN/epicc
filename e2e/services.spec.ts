import { expect, test } from '@playwright/test';

const expertises = [
  { name: 'Lancement de marque', detail: 'Plateforme de marque' },
  {
    name: 'Restructuration d’identité',
    detail: 'Faire évoluer une marque existante',
  },
  { name: 'Réseaux sociaux', detail: 'Google Ads & référencement' },
  { name: 'Création de contenus visuels', detail: 'Photo & vidéo' },
  { name: 'Graphisme', detail: 'Cartes de visite' },
  { name: 'Événementiel & scénographie', detail: 'Conception & coordination' },
];

test('au clic sur une expertise, desktop affiche son propre détail', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#prestations');

  for (const { name, detail } of expertises) {
    const service = page.locator('.vitrine-service', {
      has: page.getByText(name, { exact: true }),
    });
    await service.locator('summary').click();
    await expect(service.getByText(detail)).toBeVisible();
    await expect(page.locator('.vitrine-service-detail[open]')).toHaveCount(1);
  }
});

test('le détail des expertises est masqué sur mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#prestations');

  await expect(page.locator('.vitrine-service-detail').first()).toBeHidden();
});
