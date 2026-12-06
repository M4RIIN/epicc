import { expect, test, type Page } from '@playwright/test';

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

const openExpertises = (page: Page) =>
  page.locator('.vitrine-service-tooltip:popover-open');

test('au clic sur une expertise, desktop affiche son propre détail', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#prestations');

  for (const { name, detail } of expertises) {
    const service = page.locator('.vitrine-service', {
      has: page.getByText(name, { exact: true }),
    });
    await service.locator('.vitrine-service-toggle').click();
    await expect(openExpertises(page)).toHaveCount(1);
    await expect(service.getByText(detail)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(openExpertises(page)).toHaveCount(0);
  }
});

test('le détail des expertises est masqué sur mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#prestations');

  await expect(page.locator('.vitrine-service-detail').first()).toBeHidden();
});

test('la modale d’une expertise se ferme au clic n’importe où et avec Échap', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#prestations');
  const toggle = page.locator('.vitrine-service-toggle').first();

  await toggle.click();
  await expect(openExpertises(page)).toHaveCount(1);
  await page.mouse.click(10, 10);
  await expect(openExpertises(page)).toHaveCount(0);

  await toggle.click();
  await expect(openExpertises(page)).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(openExpertises(page)).toHaveCount(0);
});

test('la modale s’ouvre sous le lettrage sans décaler la mise en page', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#prestations');
  const projectsTop = () =>
    page
      .locator('#projets')
      .evaluate((element) => element.getBoundingClientRect().y + scrollY);
  const before = await projectsTop();

  await page.locator('.vitrine-service-toggle').first().click();
  await expect(openExpertises(page)).toHaveCount(1);

  expect(await projectsTop()).toBe(before);

  const lettering = await page
    .locator('.vitrine-service-tooltip-lettering')
    .first()
    .boundingBox();
  const panel = await page
    .locator('.vitrine-service-detail-panel')
    .first()
    .boundingBox();
  expect(panel!.y + panel!.height).toBeGreaterThan(lettering!.y);
  expect(panel!.y).toBeGreaterThanOrEqual(lettering!.y);
});
