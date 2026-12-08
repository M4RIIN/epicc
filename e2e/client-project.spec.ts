import { expect, test } from '@playwright/test';

test.describe('fiche Amafolia', () => {
  test.use({ javaScriptEnabled: false });

  test('le premier projet ouvre une fiche navigable sur mobile', async ({
    page,
  }) => {
    const route = '/clients/amafolia/';
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    const firstProject = page.locator('.vitrine-project').first();
    await expect(firstProject).toHaveAttribute('data-project', 'Amafolia');
    const links = firstProject.getByRole('link', {
      name: 'Amafolia — découvrir l’identité visuelle',
    });
    await expect(links).toHaveCount(3);
    await links.first().click();
    await expect(page).toHaveURL(route);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Amafolia',
    );

    const images = page.locator('.amafolia img:visible');
    expect(await images.count()).toBeGreaterThan(4);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate(
            (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.setViewportSize({ width: 1024, height: 900 });
    const logo = (await page.locator('.amafolia-logo').boundingBox())!;
    const interventions = (await page
      .locator('.amafolia-interventions')
      .boundingBox())!;
    expect(logo.y + logo.height).toBeLessThan(interventions.y);

    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute('href');
    expect(new URL(canonical!).pathname).toBe(route);
    const sitemap = await page.request.get('/sitemap.xml');
    expect(await sitemap.text()).toContain(`<loc>${canonical}</loc>`);
    await page.getByRole('link', { name: 'Tous les projets' }).click();
    await expect(page).toHaveURL('/#projets');
  });
});

for (const javaScriptEnabled of [false, true]) {
  test(`projet Viandes des Sommets accessible et référencé, JavaScript ${javaScriptEnabled}`, async ({
    browser,
  }, testInfo) => {
    const context = await browser.newContext({
      javaScriptEnabled,
      reducedMotion: 'reduce',
    });
    try {
      const page = await context.newPage();
      const response = await page.goto('/clients/viandes-des-sommets/');
      await page.evaluate(() => {
        document.documentElement.style.scrollBehavior = 'auto';
      });
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(
        'Viandes des Sommets — Identité visuelle & logo | EPICC',
      );
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        'Viandes des Sommets',
      );
      await expect(page.getByRole('list', { name: 'Missions' })).toContainText(
        'Lancement d’une nouvelle marque',
      );
      await expect(
        page.getByRole('region', { name: 'Construction du logo' }),
      ).toContainText('regroupement d’éleveurs des Pyrénées');
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        'http://127.0.0.1:3190/clients/viandes-des-sommets/',
      );
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        'content',
        /construction du logo/,
      );
      const graph = await page
        .locator('script[type="application/ld+json"]')
        .textContent();
      const structured = JSON.parse(graph!);
      expect(
        structured['@graph'].map((item: { '@type': string }) => item['@type']),
      ).toEqual(['WebPage', 'CreativeWork', 'BreadcrumbList']);
      const menu = page.getByRole('navigation', {
        name: 'Navigation principale',
      });
      await expect(
        menu.getByRole('link', { name: 'Menu — accueil EPICC' }),
      ).toHaveAttribute('href', '/');
      await expect(
        menu.getByRole('link', { name: 'À propos' }),
      ).toHaveAttribute('href', '/#a-propos');
      await expect(
        menu.getByRole('link', { name: 'Les expertises' }),
      ).toHaveAttribute('href', '/#prestations');
      const images = page.locator('.client-project img:not([aria-hidden] img)');
      await expect(images).toHaveCount(19);
      const cover = page.getByRole('img', {
        name: /pièce de viande suspendue/i,
      });
      for (const width of [1920, 1440, 1024, 375, 320]) {
        await page.setViewportSize({ width, height: 1000 });
        for (const img of await images.all()) {
          await img.scrollIntoViewIfNeeded();
          await expect
            .poll(() =>
              img.evaluate(
                (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
              ),
            )
            .toBe(true);
        }
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
        const coverBox = (await cover.boundingBox())!;
        expect(coverBox.width / coverBox.height).toBeCloseTo(1364 / 791, 2);
        expect(coverBox.x).toBeGreaterThan(0);
        expect(coverBox.x + coverBox.width).toBeLessThan(width);
        if (javaScriptEnabled && [1920, 375].includes(width)) {
          await images.evaluateAll(async (elements) => {
            await Promise.all(
              elements.map((element) => (element as HTMLImageElement).decode()),
            );
          });
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({
            path: testInfo.outputPath(`client-${width}.png`),
            fullPage: true,
          });
        }
      }
      await menu.getByRole('link', { name: 'Les projets clients' }).click();
      await expect(page).toHaveURL('/#projets');
      await page
        .getByRole('link', {
          name: 'Viandes des Sommets — découvrir l’identité visuelle',
        })
        .first()
        .click();
      await expect(page).toHaveURL('/clients/viandes-des-sommets/');
      const sitemap = await page.request.get('/sitemap.xml');
      expect(await sitemap.text()).toContain(
        '<loc>http://127.0.0.1:3190/clients/viandes-des-sommets/</loc>',
      );
    } finally {
      await context.close();
    }
  });
}

test('le reportage défile en boucle dans les deux sens sans commande de pause', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto('/clients/viandes-des-sommets/');
  await expect(page.locator('.vds-gallery').getByRole('checkbox')).toHaveCount(
    0,
  );
  const tracks = page.locator('.vds-photo-track');
  await expect(tracks).toHaveCount(2);
  for (const track of await tracks.all()) {
    await expect(track).toHaveCSS('animation-play-state', 'running');
  }

  const positions = await tracks.evaluateAll((elements) =>
    elements.map((element) => {
      const [animation] = element.getAnimations();
      if (!animation) throw new Error('Animation du reportage introuvable');
      animation.pause();
      const positionAt = (time: number) => {
        animation.currentTime = time;
        return element.getBoundingClientRect().x;
      };
      return {
        start: positionAt(0),
        later: positionAt(1000),
        loop: positionAt(30000),
      };
    }),
  );
  const top = positions[0]!;
  const bottom = positions[1]!;
  expect(top.later).toBeLessThan(top.start);
  expect(bottom.later).toBeGreaterThan(bottom.start);
  expect(top.loop).toBeCloseTo(top.start);
  expect(bottom.loop).toBeCloseTo(bottom.start);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const track of await tracks.all()) {
    await expect(track).toHaveCSS('animation-name', 'none');
    await expect(track.getByRole('img')).toHaveCount(4);
    const lastPhoto = track.getByRole('img').last();
    const photoBox = (await lastPhoto.boundingBox())!;
    expect(photoBox.x + photoBox.width).toBeLessThanOrEqual(1920);
  }
});

test.describe('fiche Origin', () => {
  test.use({ javaScriptEnabled: false });

  for (const width of [390, 1440]) {
    test(`affiche toutes ses images sans débordement à ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/#projets');
      await page
        .getByRole('link', { name: 'Origin — découvrir l’identité visuelle' })
        .first()
        .click();
      await expect(page).toHaveURL('/clients/origin/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        'Origin',
      );
      await expect(page.getByRole('list', { name: 'Missions' })).toContainText(
        'Lancement d’une nouvelle marque',
      );

      const images = page.locator('.origin img');
      expect(await images.count()).toBeGreaterThan(15);
      for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() =>
            image.evaluate(
              (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
            ),
          )
          .toBe(true);
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);

      await page.getByRole('link', { name: 'Tous les projets' }).click();
      await expect(page).toHaveURL('/#projets');
    });
  }
});

test.describe('fiche Les Trois Sœurs', () => {
  test.use({ javaScriptEnabled: false });

  for (const width of [390, 1440]) {
    test(`affiche toutes ses images sans débordement à ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/#projets');
      await page
        .getByRole('link', {
          name: 'Les Trois Sœurs — découvrir l’identité visuelle',
        })
        .first()
        .click();
      await expect(page).toHaveURL('/clients/les-trois-soeurs/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        'Les Trois Sœurs',
      );
      await expect(
        page.getByRole('heading', { name: 'Feed Instagram @lestroisoeurs' }),
      ).toBeVisible();
      await expect(page.getByLabel('Vidéo du reportage')).toHaveCount(1);
      await expect(page.getByLabel('Vidéo des macros')).toHaveCount(1);

      const images = page.locator('.soeurs img');
      expect(await images.count()).toBeGreaterThan(8);
      for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() =>
            image.evaluate(
              (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
            ),
          )
          .toBe(true);
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);

      await page.getByRole('link', { name: 'Tous les projets' }).click();
      await expect(page).toHaveURL('/#projets');
    });
  }
});

test('fiche Gascons : vidéo du logo, visuels chargés et mise en page sans débordement', async ({
  page,
}) => {
  await page.goto('/#projets');
  await page
    .getByRole('figure', { name: 'Gascons', exact: true })
    .getByRole('link')
    .first()
    .click();
  await expect(page).toHaveURL('/clients/gascons/');
  await expect(page).toHaveTitle(
    'Gascons — Identité visuelle & lancement de marque | EPICC',
  );
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Gascons');
  await expect(page.getByRole('list', { name: 'Interventions' })).toContainText(
    'ateliers de positionnement de marque',
  );
  await expect(
    page.getByRole('region', { name: 'Faire connaître la race gasconne' }),
  ).toContainText('Salon de l’agriculture en 2026');

  const video = page.locator('video.gascons-film');
  await expect(video).toHaveAttribute('src', /gascons-1997-.+\.mp4$/);
  expect(
    (await page.request.get((await video.getAttribute('src'))!)).ok(),
  ).toBe(true);

  const capsules = page.locator('.gascons-capsules video:not([aria-hidden] *)');
  await expect(capsules).toHaveCount(3);
  for (const [index, speaker] of ['quentin', 'nicolas', 'daniel'].entries()) {
    const capsule = capsules.nth(index);
    await expect(capsule).toHaveAttribute(
      'src',
      new RegExp(`gascons-${speaker}-.+\\.mp4$`),
    );
    await expect(capsule).not.toHaveAttribute('controls');
  }
  const capsuleHeights = await page
    .locator('.gascons-capsules video')
    .evaluateAll((videos) =>
      videos.map((video) => video.getBoundingClientRect().height),
    );
  expect(new Set(capsuleHeights).size).toBe(1);

  const carousel = page.locator('.gascons-capsules');
  await carousel.evaluate((element) =>
    element.scrollIntoView({ block: 'center', behavior: 'instant' }),
  );
  const carouselBox = (await carousel.boundingBox())!;
  await page.mouse.click(
    carouselBox.x + carouselBox.width / 2,
    carouselBox.y + carouselBox.height / 2,
  );
  await page.getByRole('button', { name: 'Fermer' }).click();
  await expect(page.locator('dialog.gascons-capsule-viewer')).toBeHidden();
  await page.mouse.move(0, 0);
  const trackPosition = () =>
    carousel
      .locator('.gascons-capsules-track')
      .evaluate((track) => getComputedStyle(track).transform);
  const positionAfterClosing = await trackPosition();
  await expect.poll(trackPosition).not.toBe(positionAfterClosing);

  await page
    .getByRole('button', { name: /Regarder en grand avec le son.+Nicolas/ })
    .press('Enter');
  const viewer = page.getByRole('dialog', { name: /Nicolas/ });
  await expect(viewer).toBeVisible();
  const viewerVideo = viewer.locator('video');
  await expect(viewerVideo).toHaveAttribute('src', /gascons-nicolas-.+\.mp4$/);
  await expect(viewerVideo).toHaveAttribute('controls');
  expect(
    await viewerVideo.evaluate((video: HTMLVideoElement) => video.muted),
  ).toBe(false);
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(
    page.locator('dialog.gascons-capsule-viewer video'),
  ).not.toHaveAttribute('src');

  for (const width of [1920, 1024, 375]) {
    await page.setViewportSize({ width, height: 900 });
    const images = page.locator('.gascons img');
    await expect(images).toHaveCount(21);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate(
            (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

test.describe('pages en préparation', () => {
  const pages = [
    ['Le Conseil', '/clients/le-conseil/'],
    ['Deux Main', '/clients/deux-main/'],
    ['Le Carré Vert', '/clients/le-carre-vert/'],
    ['Allegria', '/clients/allegria/'],
    ['Fitness by Leslie', '/clients/fitness-by-leslie/'],
    ['La Grinta', '/clients/la-grinta/'],
    ['Casamatta', '/clients/casamatta/'],
    ['L’Écluse Douze', '/clients/l-ecluse-douze/'],
  ] as const;

  for (const [name, route] of pages) {
    test(`${name} affiche le message d’attente`, async ({ page }) => {
      await page.goto(route);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
      const message = page.getByRole('img', {
        name: 'Patiente, EPICC mijote cette page.',
      });
      await expect(message).toBeVisible();
      expect(
        await message.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
        ),
      ).toBe(true);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex',
      );
    });
  }

  test('la fiche d’accueil mène à la page en préparation', async ({ page }) => {
    await page.goto('/');
    await page
      .getByRole('figure', { name: 'Casamatta', exact: true })
      .getByRole('link')
      .first()
      .click();
    await expect(page).toHaveURL('/clients/casamatta/');
  });
});
