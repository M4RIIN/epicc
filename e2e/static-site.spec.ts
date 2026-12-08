import { readFile, readdir } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test('le build ne publie que les pages et fichiers de la vitrine', async ({
  request,
}) => {
  expect((await readdir('dist/site')).sort()).toEqual([
    '.htaccess',
    '404.html',
    'assets',
    'clients',
    'fonts',
    'index.html',
    'llms.txt',
    'mentions-legales',
    'robots.txt',
    'sitemap.xml',
  ]);
  for (const route of [
    '/',
    '/clients/amafolia/',
    '/clients/gascons/',
    '/clients/viandes-des-sommets/',
    '/clients/origin/',
    '/clients/les-trois-soeurs/',
    '/mentions-legales/',
  ]) {
    const response = await request.get(route);
    expect(response.ok()).toBe(true);
    const file =
      route === '/'
        ? 'dist/site/index.html'
        : 'dist/site' + route + 'index.html';
    expect(await response.text()).toEqual(await readFile(file, 'utf8'));
  }
  for (const route of [
    '/connect',
    '/api/health',
    '/api/v1/project-images',
    '/ancienne-page',
  ]) {
    expect((await request.get(route)).status()).toBe(404);
  }
  const robots = await request.get('/robots.txt');
  expect(await robots.text()).toContain(
    'Sitemap: http://127.0.0.1:3190/sitemap.xml',
  );
  const llms = await (await request.get('/llms.txt')).text();
  expect(llms).toContain('agence de communication culinaire à Toulouse');
  expect(llms).toContain('(http://127.0.0.1:3190/clients/gascons/)');
});

test('le mobile charge la vidéo d’accueil avec une couverture WebP et sans code React', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const hero = page.locator('.vitrine-cover > .vitrine-film-tall > video');
  await expect(hero).toHaveAttribute('preload', 'none');
  await expect(hero).toHaveAttribute('poster', /\.webp$/);
  const poster = await page.request.get((await hero.getAttribute('poster'))!);
  expect(poster.headers()['content-type']).toBe('image/webp');
  expect(poster.headers()['cache-control']).toContain('immutable');
  const source = (await hero.getAttribute('src'))!;
  const video = await page.request.get(source, {
    headers: { Range: 'bytes=0-99' },
  });
  expect(video.status()).toBe(206);
  expect(video.headers()['content-type']).toBe('video/mp4');
  expect(video.headers()['content-range']).toMatch(/^bytes 0-99\//);
  const font = await page.request.get('/fonts/roboto-mono.woff2');
  expect(font.headers()['content-type']).toBe('font/woff2');
  expect((await font.body()).byteLength).toBeLessThan(120_000);
  const scripts = page.locator('script[src^="/assets/"]');
  await expect(scripts).toHaveCount(2);
  for (const path of await scripts.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute('src')!),
  )) {
    const script = await page.request.get(path);
    expect((await script.body()).byteLength).toBeLessThan(3700);
  }
  await page.goto('/clients/viandes-des-sommets/');
  await expect(page.locator('script[src^="/assets/"]')).toHaveCount(1);
});

test('le logo accompagne le pointeur sur l’accueil et sur les fiches', async ({
  page,
}) => {
  for (const path of [
    '/',
    '/clients/amafolia/',
    '/clients/gascons/',
    '/clients/viandes-des-sommets/',
    '/clients/origin/',
    '/clients/les-trois-soeurs/',
    '/mentions-legales/',
  ]) {
    await page.goto(path);
    const logo = page.locator('.epicc-pointer-logo');
    const icon = page.locator('link[rel="icon"]');
    const imagePath = (await logo.getAttribute('src'))!;
    await expect(icon).toHaveAttribute('href', imagePath);
    await expect(icon).toHaveAttribute('sizes', '64x64');
    const response = await page.request.get(imagePath);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toBe('image/png');
    await page.mouse.move(100, 100);
    await expect(logo).toBeVisible();
    await expect(logo).toHaveCSS('pointer-events', 'none');
    await expect(logo).toHaveCSS('border-width', '0px');
    await expect(logo).toHaveCSS('box-shadow', 'none');
    await expect(logo).toHaveCSS('translate', '12px 12px');
    expect(await logo.boundingBox()).toMatchObject({ x: 112, y: 112 });
    await logo.evaluate((image) => (image as HTMLImageElement).decode());

    const { width, height } = page.viewportSize()!;
    await page.mouse.move(width - 1, height - 1);
    await expect(logo).toHaveAttribute('data-flip-x', '');
    await expect(logo).toHaveAttribute('data-flip-y', '');
    expect(await logo.boundingBox()).toMatchObject({
      x: width - 53,
      y: height - 53,
    });
    await page.mouse.move(-1, -1);
    await expect(logo).toBeHidden();
  }
});

test('le logo distingue la souris du tactile sur un appareil hybride', async ({
  browser,
}) => {
  const page = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 375, height: 812 },
  });
  try {
    await page.goto('/');
    const logo = page.locator('.epicc-pointer-logo');
    await page.mouse.move(100, 100);
    await expect(logo).toBeVisible();
    await page.touchscreen.tap(100, 100);
    await expect(logo).toBeHidden();
  } finally {
    await page.close();
  }
});
