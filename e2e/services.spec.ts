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

const visibleDetails = (page: Page) =>
  page.locator('.vitrine-service-detail:visible');

const toggleOf = (page: Page, name: string) =>
  page.getByRole('button', { name: `Détail : ${name}` });

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`au clic sur un encart, son détail seul s’affiche (${viewport.width}px)`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/#prestations');
    await expect(visibleDetails(page)).toHaveCount(0);

    for (const { name, detail } of expertises) {
      await toggleOf(page, name).click();
      await expect(visibleDetails(page)).toHaveCount(1);
      await expect(visibleDetails(page).getByText(detail)).toBeVisible();
      await expect(toggleOf(page, name)).toHaveAttribute(
        'aria-expanded',
        'true',
      );
    }
  });
}

test('un second clic sur le même encart referme le détail', async ({
  page,
}) => {
  await page.goto('/#prestations');
  const toggle = toggleOf(page, 'Graphisme');

  await toggle.click();
  await expect(visibleDetails(page)).toHaveCount(1);
  await toggle.click();
  await expect(visibleDetails(page)).toHaveCount(0);
});

test('le haut reste visible et le détail s’affiche centré en dessous', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#prestations');
  const lastService = page.locator('.vitrine-service').last();

  await toggleOf(page, 'Graphisme').click();

  await expect(page.locator('.vitrine-service dt img').first()).toBeVisible();
  const service = (await lastService.boundingBox())!;
  const detail = (await visibleDetails(page).boundingBox())!;
  const section = (await page.locator('.vitrine-services').boundingBox())!;
  expect(detail.y).toBeGreaterThanOrEqual(service.y + service.height);
  const sectionCentre = section.x + section.width / 2;
  expect(detail.x + detail.width / 2).toBeCloseTo(sectionCentre, -1);
});
