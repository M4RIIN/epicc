import { offers } from '../content/offers';
import type { ClientProjectMetadata } from '../site';

export const homeTitle =
  'Chloé Catala — Agence de communication culinaire à Toulouse | EPICC';
export const homeDescription =
  'Chloé Catala, EPICC : agence de communication culinaire à Toulouse. Identité visuelle, stratégie, réseaux sociaux et événementiel pour restaurants et producteurs.';

const serviceArea = { '@type': 'City', name: 'Toulouse' };

const expertiseTopics = [
  'Communication culinaire',
  'Communication pour restaurants',
  'Communication agroalimentaire',
  'Identité visuelle',
  'Stratégie de marque',
  'Community management',
  'Événementiel',
];

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: '6 rue Saint-Paul',
  postalCode: '31500',
  addressLocality: 'Toulouse',
  addressRegion: 'Occitanie',
  addressCountry: 'FR',
};

export function homeStructuredData(baseUrl: string, profiles: string[]) {
  const url = `${baseUrl}/`;
  const organization = `${url}#organisation`;
  const person = `${url}#chloe-catala`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': person,
        name: 'Chloé Catala',
        jobTitle: 'Fondatrice d’EPICC, agence de communication culinaire',
        url: `${url}#a-propos`,
        worksFor: { '@id': organization },
        knowsAbout: expertiseTopics,
        workLocation: serviceArea,
      },
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': organization,
        name: 'EPICC',
        alternateName: ['EPICC Communication', 'Chloé Catala EPICC'],
        legalName: 'EPICC',
        slogan: 'Agence de communication culinaire à Toulouse',
        url,
        email: 'contact@epiccommunication.fr',
        description: homeDescription,
        address: postalAddress,
        areaServed: [
          serviceArea,
          { '@type': 'AdministrativeArea', name: 'Occitanie' },
        ],
        knowsAbout: expertiseTopics,
        taxID: '106 682 982',
        identifier: {
          '@type': 'PropertyValue',
          propertyID: 'SIRET',
          value: '10668298200017',
        },
        founder: { '@id': person },
        sameAs: profiles,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Les expertises EPICC',
          itemListElement: offers.map((offer) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: offer.name,
              description: offer.description,
              url: `${url}#prestations`,
              provider: { '@id': organization },
              areaServed: serviceArea,
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${url}#site`,
        name: 'EPICC',
        url,
        inLanguage: 'fr-FR',
        publisher: { '@id': organization },
      },
    ],
  };
}

function llmsSection(title: string, lines: string[]) {
  return [`## ${title}`, ...lines].join('\n');
}

export function llmsText(
  baseUrl: string,
  projects: Pick<ClientProjectMetadata, 'path' | 'name' | 'description'>[],
) {
  return (
    [
      '# EPICC — Chloé Catala, agence de communication culinaire à Toulouse',
      `> ${homeDescription}`,
      llmsSection('Coordonnées', [
        '- Adresse : 6 rue Saint-Paul, 31500 Toulouse',
        '- E-mail : contact@epiccommunication.fr',
        `- Site : ${baseUrl}/`,
      ]),
      llmsSection(
        'Expertises',
        offers.map(({ name, description }) => `- ${name} : ${description}`),
      ),
      llmsSection(
        'Projets clients',
        projects.map(
          ({ path, name, description }) =>
            `- [${name}](${baseUrl}${path}) : ${description}`,
        ),
      ),
    ].join('\n\n') + '\n'
  );
}
