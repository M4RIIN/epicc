import { expect, test, type Page } from '@playwright/test';

const expertises = [
  {
    name: 'Lancement de marque',
    desktop: 'Stratégie',
    mobile: 'Plateforme de marque',
  },
  {
    name: 'Restructuration d’identité',
    desktop: 'Benchmark et audit',
    mobile: 'Faire évoluer une marque existante',
  },
  {
    name: 'Réseaux sociaux',
    desktop: 'Community management',
    mobile: 'Google Ads & référencement',
  },
  {
    name: 'Création de contenus visuels',
    desktop: 'Drone',
    mobile: 'Photo & vidéo',
  },
  { name: 'Graphisme', desktop: 'Supports prints', mobile: 'Cartes de visite' },
  {
    name: 'Événementiel & scénographie',
    desktop: 'Teams building',
    mobile: 'Conception & coordination',
  },
];

const visibleDetails = (page: Page) =>
  page.locator('.vitrine-service-detail:visible');

const toggleOf = (page: Page, name: string) =>
  page.getByRole('button', { name: `Détail : ${name}` });

for (const { viewport, text } of [
  { viewport: { width: 1440, height: 900 }, text: 'desktop' as const },
  { viewport: { width: 390, height: 844 }, text: 'mobile' as const },
]) {
  test(`au clic sur un encart, son détail seul s’affiche (${viewport.width}px)`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/#prestations');
    await expect(visibleDetails(page)).toHaveCount(0);

    for (const { name, [text]: detail } of expertises) {
      await toggleOf(page, name).click();
      await expect(visibleDetails(page)).toHaveCount(1);
      await expect(
        visibleDetails(page)
          .getByText(detail, { exact: true })
          .locator('visible=true'),
      ).toHaveCount(1);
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
  const picker = page.locator('.vitrine-service-picker');

  await toggleOf(page, 'Graphisme').click();

  await expect(picker).toBeVisible();
  const pickerBox = (await picker.boundingBox())!;
  const detail = (await visibleDetails(page).boundingBox())!;
  const section = (await page.locator('.vitrine-services').boundingBox())!;
  expect(detail.y).toBeGreaterThanOrEqual(pickerBox.y + pickerBox.height);
  const sectionCentre = section.x + section.width / 2;
  expect(detail.x + detail.width / 2).toBeCloseTo(sectionCentre, -1);
});
