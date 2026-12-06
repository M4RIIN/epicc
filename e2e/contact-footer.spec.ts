import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { instagramProfileUrl } from '../apps/web/app/content/instagram';
import { downloadLatestPublications } from '../tools/instagram';

const web3FormsEndpoint = 'https://api.web3forms.com/submit';

async function fillContactForm(page: Page) {
  await page.getByLabel('Nom', { exact: true }).fill('Dupont');
  await page.getByLabel('Prénom', { exact: true }).fill('Camille');
  await page
    .getByLabel('E-mail', { exact: true })
    .fill('camille@questboard.test');
  await page
    .getByLabel('Demande', { exact: true })
    .fill('Une nouvelle identité pour mon restaurant.');
}

test('le formulaire envoie la demande à Web3Forms et confirme l’envoi', async ({
  page,
}) => {
  let sentFields: Record<string, string> = {};
  await page.route(web3FormsEndpoint, async (route) => {
    const request = route.request();
    const body = await new Response(new Uint8Array(request.postDataBuffer()!), {
      headers: { 'content-type': (await request.headerValue('content-type'))! },
    }).formData();
    sentFields = Object.fromEntries(body) as Record<string, string>;
    await route.fulfill({ json: { success: true } });
  });
  await page.goto('/#contact');
  await fillContactForm(page);
  await page.getByRole('button', { name: 'Envoyer ma demande' }).click();

  await expect(page.getByRole('status')).toHaveText(
    'Merci, demande envoyée. Je vous réponds très vite.',
  );
  expect(sentFields).toMatchObject({
    access_key: 'f94cbe2e-6201-430c-976e-d3d2048deb85',
    nom: 'Dupont',
    prenom: 'Camille',
    email: 'camille@questboard.test',
    demande: 'Une nouvelle identité pour mon restaurant.',
  });
  await expect(page.getByLabel('Nom', { exact: true })).toHaveValue('');
});

test('le formulaire garde la saisie et prévient quand l’envoi échoue', async ({
  page,
}) => {
  await page.route(web3FormsEndpoint, (route) =>
    route.fulfill({ status: 400, json: { success: false } }),
  );
  await page.goto('/#contact');
  await fillContactForm(page);
  await page.getByRole('button', { name: 'Envoyer ma demande' }).click();

  await expect(page.getByRole('status')).toContainText('Échec de l’envoi');
  await expect(page.getByLabel('Nom', { exact: true })).toHaveValue('Dupont');
});

test('le bloc Instagram et le pied de page mènent aux réseaux sociaux', async ({
  page,
}) => {
  await page.goto('/');
  await expect(
    page.getByRole('link', { name: 'Suivez-moi sur Instagram' }),
  ).toHaveAttribute('href', instagramProfileUrl);
  const publications = page.locator('.vitrine-instagram-feed img');
  await expect(publications).toHaveCount(3);

  const socialNetworks = page.getByRole('navigation', {
    name: 'Réseaux sociaux',
  });
  for (const [name, href] of [
    ['Facebook', 'https://facebook.example/epicc'],
    ['Instagram', instagramProfileUrl],
    ['LinkedIn', 'https://linkedin.example/epicc'],
  ] as const)
    await expect(socialNetworks.getByRole('link', { name })).toHaveAttribute(
      'href',
      href,
    );
  const footer = page.getByRole('contentinfo');
  await expect(footer.getByText('Mentions légales')).toBeVisible();
  await expect(footer.getByText('Site par @Nicolas Marin')).toBeVisible();
});

for (const width of [1440, 390, 320]) {
  test(`le contact, Instagram et le pied de page tiennent dans l’écran à ${width} px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/#contact');
    const overflowing = await page.evaluate(
      () =>
        [
          ...document.querySelectorAll(
            '.vitrine-contact *, .vitrine-instagram *, .vitrine-footer *',
          ),
        ].filter(
          (element) => element.getBoundingClientRect().right > innerWidth + 0.5,
        ).length,
    );
    expect(overflowing).toBe(0);
    const sendButton = page.getByRole('button', { name: 'Envoyer ma demande' });
    expect((await sendButton.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  });
}

test('la vidéo de contact s’affiche en bandeau dans l’encart, au-dessus du titre', async ({
  page,
}) => {
  await page.goto('/#contact');
  const video = page.locator('.vitrine-contact-film video');
  await expect(video).toHaveAttribute('src', /contact-epicc-.+\.mp4$/);
  const { filmBox, titleTop, frameBox, formBox } = await page
    .locator('#contact')
    .evaluate((section) => ({
      filmBox: section
        .querySelector('.vitrine-contact-film')!
        .getBoundingClientRect()
        .toJSON() as DOMRect,
      titleTop: section.querySelector('h2')!.getBoundingClientRect().top,
      frameBox: section
        .querySelector('.vitrine-contact-frame')!
        .getBoundingClientRect()
        .toJSON() as DOMRect,
      formBox: section
        .querySelector('form')!
        .getBoundingClientRect()
        .toJSON() as DOMRect,
    }));
  expect(filmBox.bottom).toBeLessThan(titleTop);
  expect(filmBox.top).toBeGreaterThan(frameBox.top);
  expect(filmBox.left).toBeCloseTo(formBox.left, 0);
  expect(filmBox.width).toBeCloseTo(formBox.width, 0);
  expect(filmBox.width / filmBox.height).toBeCloseTo(521 / 121, 1);
});

test('le build garde les trois dernières publications illustrées d’Instagram', async () => {
  const media = [
    {
      id: '1',
      caption: 'Nouvelle identité pour un bistrot\nSuite du texte',
      media_type: 'IMAGE',
      media_url: 'https://cdn.instagram.test/1.jpg',
      permalink: 'https://www.instagram.com/p/un/',
    },
    {
      id: '2',
      media_type: 'VIDEO',
      thumbnail_url: 'https://cdn.instagram.test/2.jpg',
      permalink: 'https://www.instagram.com/p/deux/',
    },
    {
      id: '3',
      media_type: 'VIDEO',
      permalink: 'https://www.instagram.com/p/sans-apercu/',
    },
    {
      id: '4',
      caption: 'Carrousel',
      media_type: 'CAROUSEL_ALBUM',
      media_url: 'https://cdn.instagram.test/4.jpg',
      permalink: 'https://www.instagram.com/p/quatre/',
    },
    {
      id: '5',
      media_type: 'IMAGE',
      media_url: 'https://cdn.instagram.test/5.jpg',
      permalink: 'https://www.instagram.com/p/cinq/',
    },
  ];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (input) => {
    const url = new URL(input instanceof Request ? input.url : input);
    if (url.hostname === 'graph.instagram.com')
      return Response.json({ data: media });
    return new Response(`image ${url.pathname}`);
  };
  const folder = await mkdtemp(join(tmpdir(), 'instagram-'));
  try {
    const publications = await downloadLatestPublications('jeton', folder);
    expect(publications).toEqual([
      {
        file: join(folder, 'instagram-1.jpg'),
        alt: 'Publication Instagram : Nouvelle identité pour un bistrot',
        url: 'https://www.instagram.com/p/un/',
      },
      {
        file: join(folder, 'instagram-2.jpg'),
        alt: 'Publication Instagram d’EPICC',
        url: 'https://www.instagram.com/p/deux/',
      },
      {
        file: join(folder, 'instagram-4.jpg'),
        alt: 'Publication Instagram : Carrousel',
        url: 'https://www.instagram.com/p/quatre/',
      },
    ]);
    expect(await readFile(publications[1]!.file, 'utf8')).toBe('image /2.jpg');
  } finally {
    globalThis.fetch = realFetch;
    await rm(folder, { recursive: true, force: true });
  }
});

test('le formulaire présente ses champs dans l’ordre de la maquette', async ({
  page,
}) => {
  await page.goto('/#contact');
  await expect(page.locator('.vitrine-contact-field label')).toHaveText([
    'E-mail',
    'Nom',
    'Prénom',
    'Demande',
  ]);
});
