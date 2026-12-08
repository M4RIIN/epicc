import { expect, test, type Page } from '@playwright/test';
import { elfsightInstagramFeed } from '../apps/web/app/content/instagram';

const googleTagManagerRequest = /googletagmanager\.com/;
const elfsightRequest = /elfsightcdn\.com/;
const storedChoiceKey = 'epicc-consentement';

async function blockThirdParties(page: Page) {
  const requested: string[] = [];
  await page.route(
    (url) =>
      googleTagManagerRequest.test(url.href) || elfsightRequest.test(url.href),
    (route) => {
      requested.push(route.request().url());
      return route.fulfill({ status: 200, body: '' });
    },
  );
  return requested;
}

test('aucun service tiers ne se charge avant le choix du visiteur', async ({
  page,
}) => {
  const requested = await blockThirdParties(page);
  await page.goto('/');
  const banner = page.getByRole('dialog', {
    name: 'Vos choix sur les cookies',
  });
  await expect(banner).toBeVisible();
  await expect(
    banner.getByRole('button', { name: 'Tout refuser' }),
  ).toBeVisible();
  await expect(
    banner.getByRole('button', { name: 'Tout accepter' }),
  ).toBeVisible();
  await page.waitForTimeout(500);
  expect(requested).toEqual([]);
});

test('refuser mémorise le choix et ne charge rien, même après rechargement', async ({
  page,
}) => {
  const requested = await blockThirdParties(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Tout refuser' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.waitForTimeout(500);
  expect(requested).toEqual([]);
});

test('accepter charge Google Tag Manager avec le consentement analytique seul', async ({
  page,
}) => {
  const requested = await blockThirdParties(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Tout accepter' }).click();
  await expect
    .poll(() => requested.some((url) => /gtm\.js\?id=GTM-/.test(url)))
    .toBe(true);
  const consentCommands = await page.evaluate(() =>
    window.dataLayer
      .map((entry) => Array.from(entry as ArrayLike<unknown>))
      .filter(([command]) => command === 'consent'),
  );
  expect(consentCommands).toEqual([
    [
      'consent',
      'default',
      {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
      },
    ],
    ['consent', 'update', { analytics_storage: 'granted' }],
  ]);
});

test('le choix personnalisé charge uniquement les services cochés', async ({
  page,
}) => {
  const requested = await blockThirdParties(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Personnaliser' }).click();
  await page.getByLabel('Publications Instagram (Elfsight)').check();
  await page.getByRole('button', { name: 'Enregistrer mes choix' }).click();
  await expect
    .poll(() => requested.some((url) => elfsightRequest.test(url)))
    .toBe(true);
  expect(requested.some((url) => googleTagManagerRequest.test(url))).toBe(
    false,
  );
  await expect(
    page.locator(`.${elfsightInstagramFeed.appClassName}`),
  ).toHaveCount(1);
});

test('« Gérer mes cookies » rouvre le bandeau avec le choix actuel, sur chaque type de page', async ({
  page,
}) => {
  await blockThirdParties(page);
  for (const path of [
    '/',
    '/clients/viandes-des-sommets/',
    '/mentions-legales/',
  ]) {
    await page.goto(path);
    await page.evaluate(
      (key) =>
        localStorage.setItem(
          key,
          JSON.stringify({
            analytics: false,
            media: false,
            savedAt: Date.now(),
          }),
        ),
      storedChoiceKey,
    );
    await page.reload();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await page.getByRole('button', { name: 'Gérer mes cookies' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByLabel('Mesure d’audience')).not.toBeChecked();
  }
});

test('un choix de plus de 6 mois est redemandé', async ({ page }) => {
  await blockThirdParties(page);
  await page.goto('/');
  const sevenMonthsInMilliseconds = 213 * 24 * 60 * 60 * 1000;
  await page.evaluate(
    ({ key, age }) =>
      localStorage.setItem(
        key,
        JSON.stringify({
          analytics: true,
          media: true,
          savedAt: Date.now() - age,
        }),
      ),
    { key: storedChoiceKey, age: sevenMonthsInMilliseconds },
  );
  await page.reload();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('retirer son accord recharge la page sans le service', async ({
  page,
}) => {
  const requested = await blockThirdParties(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Tout accepter' }).click();
  await expect.poll(() => requested.length).toBeGreaterThan(0);
  const requestsBeforeWithdrawal = requested.length;
  await page.getByRole('button', { name: 'Gérer mes cookies' }).click();
  await page.getByRole('button', { name: 'Tout refuser' }).click();
  await page.waitForLoadState('load');
  await page.waitForTimeout(500);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(requested.length).toBe(requestsBeforeWithdrawal);
});

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('aucun script tiers n’est présent dans la page', async ({ request }) => {
    const html = await (await request.get('/')).text();
    expect(html).not.toMatch(/<script[^>]*googletagmanager\.com/);
    expect(html).not.toMatch(/<script[^>]*elfsightcdn\.com/);
  });
});
