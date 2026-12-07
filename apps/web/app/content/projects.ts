import {
  amafolia,
  clubDesBiches,
  allegria,
  casamatta,
  deuxMain,
  ecluseDouze,
  fitnessByLeslie,
  gascons,
  laGrinta,
  leCarreVert,
  leConseil,
  origin,
  troisSoeurs,
  viandesDesSommets,
  type ClientProjectMetadata,
  type UnderConstructionProjectMetadata,
} from '../site';

type ProjectPhoto = {
  file: string;
  width: number;
  height: number;
  alt: string;
  top?: number;
  inset?: number;
};

type ProjectCaption = {
  lettering: string;
  letteringShift: number;
  width: number;
  height: number;
  service: string;
  date: string;
  top: number;
};

export type Project = {
  name: string;
  side: 'left' | 'right';
  height: number;
  page?: ClientProjectMetadata | UnderConstructionProjectMetadata;
  caption?: ProjectCaption;
  photos: [ProjectPhoto | undefined, ProjectPhoto];
};

export const projects: Project[] = [
  {
    name: 'Amafolia',
    side: 'right',
    height: 362,
    page: amafolia,
    caption: {
      lettering: 'CaptureDecran20261029A15334241.png',
      letteringShift: -24,
      width: 194,
      height: 73,
      service: 'Restructuration',
      date: 'Octobre 2026',
      top: 272,
    },
    photos: [
      {
        file: 'projets-amafolia-entree.webp',
        width: 202,
        height: 304,
        top: 75,
        inset: 19,
        alt: 'Entrée dressée pour Amafolia.',
      },
      {
        file: 'projets-amafolia-plat.webp',
        width: 242,
        height: 337,
        inset: 18,
        alt: 'Assiette de pâtes chez Amafolia.',
      },
    ],
  },
  {
    name: 'Viandes des Sommets',
    side: 'left',
    height: 423,
    page: viandesDesSommets,
    caption: {
      lettering: 'viandes-lettrage.webp',
      letteringShift: 28,
      width: 220,
      height: 116,
      service: 'Lancement de marque',
      date: 'Décembre 2025',
      top: 199,
    },
    photos: [
      {
        file: 'projets-viandes-paturage.webp',
        width: 213,
        height: 320,
        top: 60,
        inset: 12,
        alt: 'Éleveur et troupeau en pâturage dans les Pyrénées.',
      },
      {
        file: 'projets-viandes-grillees.webp',
        width: 262,
        height: 412,
        inset: 8,
        alt: 'Pièce de viande grillée, Viandes des Sommets.',
      },
    ],
  },
  {
    name: 'Origin',
    side: 'right',
    height: 395,
    page: origin,
    caption: {
      lettering: 'IllustrationSansTitre491.png',
      letteringShift: -12,
      width: 176,
      height: 98,
      service: 'Lancement de marque',
      date: 'Décembre 2025',
      top: 188,
    },
    photos: [
      {
        file: 'projets-origin-charcuterie.webp',
        width: 220,
        height: 330,
        top: 30,
        inset: 12,
        alt: 'Planche de charcuterie et de fromages servie chez Origin.',
      },
      {
        file: 'projets-origin-portrait.webp',
        width: 248,
        height: 372,
        inset: 28,
        alt: 'Un verre à la main, chemise brodée Origin.',
      },
    ],
  },
  {
    name: 'Club des Biches',
    side: 'left',
    height: 378,
    page: clubDesBiches,
    caption: {
      lettering: 'club-des-biches-lettrage.webp',
      letteringShift: 36,
      width: 330,
      height: 97,
      service: 'Événementiel · Réseaux sociaux',
      date: 'Décembre 2025',
      top: 96,
    },
    photos: [
      {
        file: 'projets-club-des-biches-golf.webp',
        width: 213,
        height: 345,
        top: 12,
        alt: 'Un golfeur en veste jaune lit le magazine du Club des Biches.',
      },
      {
        file: 'projets-club-des-biches.webp',
        width: 211,
        height: 307,
        inset: 28,
        alt: 'Ballons texturés du Club des Biches.',
      },
    ],
  },
  {
    name: 'Gascons',
    side: 'right',
    height: 410,
    page: gascons,
    caption: {
      lettering: 'gascons-lettrage.webp',
      letteringShift: -32,
      width: 180,
      height: 64,
      service: 'Lancement de marque',
      date: 'Août 2026',
      top: 216,
    },
    photos: [
      {
        file: 'projets-gascons-etable.webp',
        width: 245,
        height: 368,
        top: 30,
        inset: 12,
        alt: 'Vache dans son étable, Gascons.',
      },
      {
        file: 'projets-gascons-boucher.webp',
        width: 254,
        height: 380,
        inset: 24,
        alt: 'Pièce de viande présentée à deux mains, Gascons.',
      },
    ],
  },
  {
    name: 'Les Trois Sœurs',
    side: 'left',
    height: 364,
    page: troisSoeurs,
    caption: {
      lettering: 'trois-soeurs-lettrage.webp',
      letteringShift: 16,
      width: 280,
      height: 153,
      service: 'Réseaux sociaux',
      date: 'Juin 2025',
      top: 242,
    },
    photos: [
      {
        file: 'projets-TroisSoeurs.png',
        width: 280,
        height: 354,
        top: 57,
        alt: 'Pancakes des Trois Sœurs.',
      },
      {
        file: 'projets-trois-soeurs-cafe.webp',
        width: 228,
        height: 341,
        inset: 24,
        alt: 'Grains de café torréfiés.',
      },
    ],
  },
  {
    name: 'Le Conseil',
    side: 'right',
    height: 299,
    page: leConseil,
    caption: {
      lettering: 'CaptureDecran20261029A1533426.png',
      letteringShift: -20,
      width: 216,
      height: 62,
      service: 'Graphisme',
      date: 'Mars 2026',
      top: 137,
    },
    photos: [
      {
        file: 'projets-CopieDeLeConseil31.png',
        width: 218,
        height: 273,
        top: 92,
        inset: 12,
        alt: 'Identité visuelle du Conseil, carte de visite.',
      },
      {
        file: 'projets-171.png',
        width: 231,
        height: 289,
        alt: 'Identité visuelle du Conseil, porte-documents.',
      },
    ],
  },
  {
    name: 'Deux Main',
    side: 'left',
    height: 491,
    page: deuxMain,
    caption: {
      lettering: 'CaptureDecran20261029A15334261.png',
      letteringShift: 32,
      width: 181,
      height: 60,
      service: 'Restructuration',
      date: 'Juillet 2026',
      top: 322,
    },
    photos: [
      {
        file: 'projets-Dsc08681.png',
        width: 262,
        height: 393,
        top: 111,
        inset: 18,
        alt: 'Préparation d’un menu, Deux Main.',
      },
      {
        file: 'projets-Dsc08481.png',
        width: 289,
        height: 434,
        alt: 'Travail en cuisine chez Deux Main.',
      },
    ],
  },
  {
    name: 'Le Carré Vert',
    side: 'right',
    height: 514,
    page: leCarreVert,
    caption: {
      lettering: 'CaptureDecran20261029A15334271.png',
      letteringShift: -8,
      width: 280,
      height: 81,
      service: 'Restructuration',
      date: 'Octobre 2026',
      top: 265,
    },
    photos: [
      {
        file: 'projets-carre-vert-dessert.webp',
        width: 315,
        height: 472,
        top: 31,
        inset: 18,
        alt: 'Dessert aux groseilles du Carré Vert.',
      },
      {
        file: 'projets-carre-vert-portrait.webp',
        width: 249,
        height: 458,
        alt: 'Portrait au Carré Vert.',
      },
    ],
  },
  {
    name: 'Allegria',
    side: 'left',
    height: 366,
    page: allegria,
    caption: {
      lettering: 'allegria-lettrage.webp',
      letteringShift: 24,
      width: 228,
      height: 96,
      service: 'Restructuration',
      date: 'Janvier 2026',
      top: 203,
    },
    photos: [
      {
        file: 'projets-allegria-vignes.webp',
        width: 269,
        height: 337,
        inset: 41,
        alt: 'Grappe de raisin dans les vignes d’Allegria.',
      },
      {
        file: 'projets-allegria-tonneaux.webp',
        width: 293,
        height: 366,
        alt: 'Tonneaux en bois chez Allegria.',
      },
    ],
  },
  {
    name: 'Fitness by Leslie',
    side: 'right',
    height: 541,
    page: fitnessByLeslie,
    caption: {
      lettering: 'fitness-lettrage.webp',
      letteringShift: -36,
      width: 160,
      height: 68,
      service: 'Lancement de marque',
      date: 'Décembre 2025',
      top: 350,
    },
    photos: [
      {
        file: 'Fitness1.png',
        width: 338,
        height: 425,
        inset: 18,
        alt: 'Séance de renforcement avec haltères, Fitness by Leslie.',
      },
      {
        file: 'Fitness2.png',
        width: 326,
        height: 409,
        top: 132,
        alt: 'Séance de fitness avec ballon, Fitness by Leslie.',
      },
    ],
  },
  {
    name: 'La Grinta',
    side: 'left',
    height: 501,
    page: laGrinta,
    caption: {
      lettering: 'CaptureDecran20261029A153342101.png',
      letteringShift: 12,
      width: 279,
      height: 95,
      service: 'Lancement de marque',
      date: 'Janvier 2026',
      top: 216,
    },
    photos: [
      {
        file: 'projets-Grinta1.png',
        width: 274,
        height: 411,
        inset: 38,
        alt: 'Microphone, création de contenu pour La Grinta.',
      },
      {
        file: 'projets-Grinta2.png',
        width: 328,
        height: 492,
        top: 17,
        alt: 'Portrait pour La Grinta.',
      },
    ],
  },
  {
    name: 'Casamatta',
    side: 'right',
    height: 417,
    page: casamatta,
    caption: {
      lettering: 'IllustrationSansTitre521.png',
      letteringShift: -16,
      width: 267,
      height: 75,
      service: 'Lancement de marque',
      date: 'Septembre 2026',
      top: 169,
    },
    photos: [
      {
        file: 'projets-Dsc19081.jpg',
        width: 218,
        height: 327,
        inset: 8,
        alt: 'Salle du restaurant Casamatta.',
      },
      {
        file: 'projets-casamatta-dessert.webp',
        width: 240,
        height: 360,
        top: 19,
        inset: 2,
        alt: 'Dessert servi chez Casamatta.',
      },
    ],
  },
  {
    name: 'L’Écluse Douze',
    side: 'left',
    height: 408,
    page: ecluseDouze,
    caption: {
      lettering: 'ecluse-douze-lettrage.webp',
      letteringShift: 20,
      width: 206,
      height: 90,
      service: 'Réseaux sociaux',
      date: 'Novembre 2025',
      top: 190,
    },
    photos: [
      {
        file: 'projets-Ecluse1.png',
        width: 302,
        height: 393,
        inset: 18,
        alt: 'Plat au fromage de L’Écluse Douze.',
      },
      {
        file: 'projets-Ecluse2.png',
        width: 316,
        height: 365,
        top: 39,
        alt: 'Dégustation à L’Écluse Douze.',
      },
    ],
  },
];
