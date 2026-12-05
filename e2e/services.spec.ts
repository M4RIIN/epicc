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
    await page.keyboard.press('Escape');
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

test('l’infobulle d’une expertise se ferme au clic extérieur et avec Échap', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#prestations');
  const openTooltips = page.locator('.vitrine-service-detail[open]');

  await page.locator('.vitrine-service summary').first().click();
  await expect(openTooltips).toHaveCount(1);
  await page.locator('#services-title').click();
  await expect(openTooltips).toHaveCount(0);

  await page.locator('.vitrine-service summary').first().click();
  await page.keyboard.press('Escape');
  await expect(openTooltips).toHaveCount(0);
});

test('l’infobulle s’ouvre du côté opposé au lettrage sans décaler la mise en page', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#prestations');
  const projectsTop = () =>
    page
      .locator('#projets')
      .evaluate((element) => element.getBoundingClientRect().y + scrollY);
  const before = await projectsTop();

  await page.locator('.vitrine-service summary').first().click();

  expect(await projectsTop()).toBe(before);

  const lettering = await page
    .locator('.vitrine-service-lettering')
    .first()
    .boundingBox();
  const tooltip = await page
    .locator('.vitrine-service-detail-panel')
    .first()
    .boundingBox();
  expect(tooltip!.x).toBeGreaterThan(lettering!.x + lettering!.width);
});
