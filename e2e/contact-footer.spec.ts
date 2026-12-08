import { expect, test, type Page } from '@playwright/test';
import {
  elfsightInstagramFeed,
  instagramProfileUrl,
} from '../apps/web/app/content/instagram';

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

test('le bloc Instagram intègre le widget Elfsight et le pied de page mène aux réseaux sociaux', async ({
  page,
}) => {
  await page.goto('/');
  await expect(
    page.getByRole('link', { name: 'Suivez-moi sur Instagram' }),
  ).toHaveAttribute('href', instagramProfileUrl);
  const feed = page.locator('.vitrine-instagram-feed');
  await expect(
    page.locator(`script[src="${elfsightInstagramFeed.platformScript}"]`),
  ).toHaveCount(0);
  await page.getByRole('button', { name: 'Tout accepter' }).click();
  await expect(
    page.locator(`script[src="${elfsightInstagramFeed.platformScript}"]`),
  ).toHaveCount(1);
  await expect(
    feed.locator(`.${elfsightInstagramFeed.appClassName}`),
  ).toHaveAttribute('data-elfsight-app-lazy', '');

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
  await expect(
    footer.getByRole('link', { name: 'Mentions légales' }),
  ).toHaveAttribute('href', '/mentions-legales/');
  await expect(footer.getByText('Site par')).toBeVisible();
  await expect(
    footer.getByRole('link', { name: '@Nicolas Marin' }),
  ).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/nicolas-marin-2a24b5133/',
  );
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
  expect(filmBox.width / filmBox.height).toBeCloseTo(16 / 9, 1);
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

test('le lien Mentions légales du pied de page ouvre la page des mentions légales', async ({
  page,
}) => {
  await page.goto('/');
  await page
    .getByRole('contentinfo')
    .getByRole('link', { name: 'Mentions légales' })
    .click();
  await expect(page).toHaveURL(/\/mentions-legales\/$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Mentions légales' }),
  ).toBeVisible();
  await expect(
    page.getByRole('main').getByRole('heading', { level: 2 }),
  ).toHaveText([
    'Éditeur du site',
    'Conception du site',
    'Hébergement',
    'Propriété intellectuelle',
    'Données personnelles',
    'Cookies et traceurs',
    'Contact',
  ]);
  await page.getByRole('link', { name: '← EPICC' }).click();
  await expect(page).toHaveURL(/\/$/);
});
