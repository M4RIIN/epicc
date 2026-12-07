import { expect, test, type Locator } from '@playwright/test';

const isMuted = (video: Locator) =>
  video.evaluate((element) => (element as HTMLVideoElement).muted);

test('sur ordinateur, la vidéo signature affiche un curseur haut-parleur et active le son au clic', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const film = page.locator('.vitrine-cover > .vitrine-film-wide');
  const video = film.locator('video');
  const toggle = film.getByRole('button', { name: 'Son de la vidéo' });

  expect(await toggle.boundingBox()).toEqual(await video.boundingBox());
  await expect(toggle).toHaveCSS('cursor', /data:image\/svg\+xml.*22 9-6 6/);
  await expect(toggle.locator('svg').first()).toBeHidden();

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(toggle).toHaveCSS('cursor', /data:image\/svg\+xml.*M15\.5/);
  expect(await isMuted(video)).toBe(false);

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  expect(await isMuted(video)).toBe(true);
});

test('sur mobile, un bouton haut-parleur sans fond en bas à droite active le son', async ({
  browser,
}) => {
  const page = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 375, height: 812 },
  });
  try {
    await page.goto('/');
    const film = page.locator('.vitrine-cover > .vitrine-film-tall');
    const video = film.locator('video');
    const toggle = film.getByRole('button', { name: 'Son de la vidéo' });

    await expect(toggle).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    const button = (await toggle.boundingBox())!;
    const frame = (await video.boundingBox())!;
    expect(button.width).toBe(48);
    expect(button.height).toBe(48);
    expect(frame.x + frame.width - (button.x + button.width)).toBe(12);
    expect(frame.y + frame.height - (button.y + button.height)).toBe(12);
    await expect(toggle.locator('.vitrine-film-sound-off')).toBeVisible();

    await toggle.tap();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(toggle.locator('.vitrine-film-sound-on')).toBeVisible();
    expect(await isMuted(video)).toBe(false);
  } finally {
    await page.close();
  }
});
