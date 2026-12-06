import { expect, test, type Page } from '@playwright/test';

const route = '/clients/club-des-biches/';

const galleryScroll = (page: Page) =>
  page
    .locator('.biches-loop-viewport')
    .evaluate((viewport) => viewport.scrollLeft);

test('le projet Club des Biches s’ouvre depuis le portfolio', async ({
  page,
}) => {
  await page.goto('/#projets');
  await page
    .getByRole('link', { name: /Club des Biches/ })
    .first()
    .click();
  await expect(page).toHaveURL(route);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Club des Biches',
  );
  await expect(page.getByRole('list', { name: 'Interventions' })).toContainText(
    'organisation d’une journée réunissant 400 invités',
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `http://127.0.0.1:3190${route}`,
  );
});

test('la galerie de la journée défile en boucle et se met en pause', async ({
  page,
}) => {
  await page.goto(route);
  const gallery = page.getByRole('region', { name: 'La journée en images' });
  await gallery.scrollIntoViewIfNeeded();
  await expect(gallery.getByRole('img')).toHaveCount(7);

  const start = await galleryScroll(page);
  await expect.poll(() => galleryScroll(page)).toBeGreaterThan(start + 10);

  await gallery
    .getByRole('button', { name: 'Mettre en pause le défilement' })
    .click();
  const paused = await galleryScroll(page);
  await page.waitForTimeout(600);
  expect(await galleryScroll(page)).toBe(paused);

  const loopWidth = await gallery
    .locator('.biches-loop-set')
    .nth(1)
    .evaluate((set: HTMLElement) => set.offsetLeft);
  for (let step = 0; step < 9; step++) {
    await gallery.getByRole('button', { name: 'Photo précédente' }).click();
    await page.waitForTimeout(550);
  }
  const wrapped = await galleryScroll(page);
  expect(wrapped).toBeGreaterThanOrEqual(0);
  expect(wrapped).toBeLessThan(loopWidth);

  await gallery
    .getByRole('button', { name: 'Reprendre le défilement' })
    .click();
  await expect.poll(() => galleryScroll(page)).not.toBe(wrapped);
});

test('la galerie reste immobile avec la préférence de mouvement réduit', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(route);
  const gallery = page.getByRole('region', { name: 'La journée en images' });
  await expect(
    gallery.getByRole('button', { name: 'Reprendre le défilement' }),
  ).toBeVisible();
  await page.waitForTimeout(600);
  expect(await galleryScroll(page)).toBe(0);
});

test('la vidéo Bicheness démarre sans le son dès qu’elle s’affiche', async ({
  page,
}) => {
  await page.goto(route);
  const video = page.getByLabel('Vidéo de la journée Bicheness');
  const isPlaying = () =>
    video.evaluate((film: HTMLVideoElement) => !film.paused);
  expect(await isPlaying()).toBe(false);
  await video.scrollIntoViewIfNeeded();
  await expect.poll(isPlaying).toBe(true);
  expect(await video.evaluate((film: HTMLVideoElement) => film.muted)).toBe(
    true,
  );
});

for (const width of [1440, 390, 320]) {
  test(`la page Club des Biches tient en ${width} px sans débordement`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(route);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
}
