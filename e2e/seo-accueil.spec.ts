import { expect, test } from '@playwright/test';

test('l’accueil expose le référencement local d’une agence de communication culinaire', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page).toHaveTitle(
    'Chloé Catala — Agence de communication culinaire à Toulouse | EPICC',
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'index, follow, max-image-preview:large',
  );
  await expect(page.locator('link[hreflang="fr-FR"]')).toHaveAttribute(
    'href',
    'http://127.0.0.1:3190/',
  );
  await expect(page.locator('meta[name="geo.placename"]')).toHaveAttribute(
    'content',
    'Toulouse',
  );

  const graph = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent())!,
  )['@graph'];
  const business = graph.find((item: { '@type': unknown }) =>
    JSON.stringify(item['@type']).includes('ProfessionalService'),
  );
  expect(business.address).toMatchObject({
    streetAddress: '6 rue Saint-Paul',
    postalCode: '31500',
    addressLocality: 'Toulouse',
  });
  expect(business.sameAs).toEqual([
    'https://facebook.example/epicc',
    'https://www.instagram.com/epicc.communication/',
    'https://linkedin.example/epicc',
  ]);
});
