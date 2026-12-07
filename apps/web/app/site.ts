export type ClientProjectMetadata = {
  path: string;
  name: string;
  title: string;
  workTitle: string;
  description: string;
  cover: { file: string; alt: string };
  presentation: string;
  previewFile: string;
};

export type UnderConstructionProjectMetadata = Pick<
  ClientProjectMetadata,
  'path' | 'name' | 'title' | 'description'
>;

function underConstructionProject(
  name: string,
  slug: string,
): UnderConstructionProjectMetadata {
  return {
    path: `/clients/${slug}/`,
    name,
    title: `${name} | EPICC`,
    description: `La page de ${name} est en préparation chez EPICC.`,
  };
}

export const amafolia: ClientProjectMetadata = {
  path: '/clients/amafolia/',
  name: 'Amafolia',
  title: 'Amafolia — Identité visuelle & photographie | EPICC',
  workTitle: 'Amafolia — Identité visuelle',
  description:
    'Découvrez la nouvelle identité d’Amafolia, restaurant italien : stratégie, création du logo, reportage photo et déclinaisons sur les supports du restaurant.',
  cover: {
    file: 'amafolia/amafolia-motif.webp',
    alt: 'Motif des logos Amafolia en bleu et vert',
  },
  presentation:
    'Amafolia, un restaurant italien qui s’offre une nouvelle identité, plus brandée, entre la brasserie et la street food, entre traditions et modernité.',
  previewFile: 'amafolia/apercu-amafolia.webp',
};

export const viandesDesSommets: ClientProjectMetadata = {
  path: '/clients/viandes-des-sommets/',
  name: 'Viandes des Sommets',
  title: 'Viandes des Sommets — Identité visuelle & logo | EPICC',
  workTitle: 'Viandes des Sommets — Identité visuelle',
  description:
    'Découvrez l’identité visuelle de Viandes des Sommets par EPICC : construction du logo, reportage photographique dans les Pyrénées et création des emballages.',
  cover: {
    file: 'viandes-des-sommets/vds-ouverture.webp',
    alt: 'Pièce de viande suspendue au-dessus d’une assiette, dans l’univers Viandes des Sommets',
  },
  presentation:
    'Nous voulions créer une identité moderne pour cette sélection de viandes premium qui touche une cible précise, les restaurants et boucheries, sur un positionnement haut de gamme.',
  previewFile: 'viandes-des-sommets/apercu-viandes-des-sommets.webp',
};

export const gascons: ClientProjectMetadata = {
  path: '/clients/gascons/',
  name: 'Gascons',
  title: 'Gascons — Identité visuelle & lancement de marque | EPICC',
  workTitle: 'Gascons — Identité visuelle',
  description:
    'Découvrez l’identité visuelle de Gascons, la Gasconne des Pyrénées : ateliers de positionnement avec les éleveurs, création du logo, étiquettes et reportages photo et vidéo dans les fermes.',
  cover: {
    file: 'gascons/gascons-pyrenees.webp',
    alt: 'Pièces de bœuf servies sur une planche face aux sommets enneigés des Pyrénées',
  },
  presentation:
    'Gascons, la viande de race Gasconne des Pyrénées : une marque construite avec les éleveurs et les élus de la race, des ateliers jusqu’aux fermes.',
  previewFile: 'gascons/apercu-gascons.webp',
};

export const origin: ClientProjectMetadata = {
  path: '/clients/origin/',
  name: 'Origin',
  title: 'Origin — Identité visuelle & lancement de marque | EPICC',
  workTitle: 'Origin — Identité visuelle',
  description:
    'Découvrez le lancement de la marque Origin, cave, café, bar et lieu de vie : stratégie, identité visuelle, reportage photo et vêtements imaginés par EPICC.',
  cover: {
    file: 'origin/origin-ouverture.webp',
    alt: 'Formes vertes et rouges de l’univers graphique Origin autour du logo',
  },
  presentation:
    'Origin, une cave, un café, un bar et un lieu de vie : une carte simple, des produits bruts et locaux, et une identité née de la convivialité.',
  previewFile: 'origin/apercu-origin.webp',
};

export const troisSoeurs: ClientProjectMetadata = {
  path: '/clients/les-trois-soeurs/',
  name: 'Les Trois Sœurs',
  title: 'Les Trois Sœurs — Contenus & réseaux sociaux | EPICC',
  workTitle: 'Les Trois Sœurs — Contenus et réseaux sociaux',
  description:
    'Découvrez l’accompagnement des Trois Sœurs par EPICC : shootings photo et vidéo du restaurant, calendrier éditorial et animation du compte Instagram.',
  cover: {
    file: 'trois-soeurs/trois-soeurs-ouverture.webp',
    alt: 'Les trois sœurs et une amie assises côte à côte sur une banquette de leur restaurant',
  },
  presentation:
    'Les Trois Sœurs, un restaurant tenu par des patronnes qu’on met en scène chaque mois : shootings photo et vidéo, réels et calendrier éditorial.',
  previewFile: 'trois-soeurs/apercu-trois-soeurs.webp',
};

export const clubDesBiches: ClientProjectMetadata = {
  path: '/clients/club-des-biches/',
  name: 'Club des Biches',
  title: 'Club des Biches — Événementiel & réseaux sociaux | EPICC',
  workTitle: 'Club des Biches — Événementiel et réseaux sociaux',
  description:
    'Découvrez l’accompagnement du Club des Biches par EPICC : organisation d’une journée de golf réunissant 400 invités, supports graphiques, photo, vidéo et réseaux sociaux.',
  cover: {
    file: 'club-des-biches/club-des-biches-ouverture.webp',
    alt: 'Les membres du Club des Biches réunis en veste bleu marine brodée',
  },
  presentation:
    'Le Club des Biches, des dirigeants golfeurs passionnés : une compétition, une soirée de 400 invités, des supports graphiques et un compte Instagram animé.',
  previewFile: 'club-des-biches/apercu-club-des-biches.webp',
};

export const leConseil = underConstructionProject('Le Conseil', 'le-conseil');
export const deuxMain = underConstructionProject('Deux Main', 'deux-main');
export const leCarreVert = underConstructionProject(
  'Le Carré Vert',
  'le-carre-vert',
);
export const allegria = underConstructionProject('Allegria', 'allegria');
export const fitnessByLeslie = underConstructionProject(
  'Fitness by Leslie',
  'fitness-by-leslie',
);
export const laGrinta = underConstructionProject('La Grinta', 'la-grinta');
export const casamatta = underConstructionProject('Casamatta', 'casamatta');
export const ecluseDouze = underConstructionProject(
  'L’Écluse Douze',
  'l-ecluse-douze',
);

export const underConstructionProjects = [
  leConseil,
  deuxMain,
  leCarreVert,
  allegria,
  fitnessByLeslie,
  laGrinta,
  casamatta,
  ecluseDouze,
];

export function getPublicSiteUrl() {
  if (!process.env.PUBLIC_SITE_URL?.trim()) return null;
  const url = new URL(process.env.PUBLIC_SITE_URL.trim());
  if (
    !['https:', 'http:'].includes(url.protocol) ||
    url.href !== url.origin + url.pathname
  )
    throw new Error(
      'PUBLIC_SITE_URL doit être une URL HTTP ou HTTPS sans identifiants, paramètres ni fragment.',
    );
  return url;
}

export function projectStructuredData(
  baseUrl: string,
  image: string,
  { path, name, title, workTitle, description }: ClientProjectMetadata,
) {
  const url = baseUrl + path;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url,
        url,
        name: title,
        description,
        inLanguage: 'fr-FR',
        isPartOf: { '@id': `${baseUrl}/#site` },
        primaryImageOfPage: { '@type': 'ImageObject', url: image },
        mainEntity: { '@id': `${url}#projet` },
        breadcrumb: { '@id': `${url}#fil-ariane` },
      },
      {
        '@type': 'CreativeWork',
        '@id': `${url}#projet`,
        name: workTitle,
        description,
        image,
        url,
        inLanguage: 'fr-FR',
        creator: { '@id': `${baseUrl}/#organisation` },
        about: { '@type': 'Organization', name },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#fil-ariane`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Accueil',
            item: `${baseUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name,
            item: url,
          },
        ],
      },
    ],
  };
}
