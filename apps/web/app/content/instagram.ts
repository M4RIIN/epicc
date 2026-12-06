export const instagramProfileUrl =
  'https://www.instagram.com/epicc.communication/';

export type InstagramPublication = {
  file: string;
  alt: string;
  url: string;
};

export const portfolioPublications: InstagramPublication[] = [
  {
    file: 'trois-soeurs/trois-soeurs-brunch.webp',
    alt: 'Une cliente prend son brunch en terrasse aux Trois Sœurs',
    url: instagramProfileUrl,
  },
  {
    file: 'amafolia/amafolia-serviette.webp',
    alt: 'Serviette en papier imprimée du logo Amafolia',
    url: instagramProfileUrl,
  },
  {
    file: 'origin/origin-tshirt-poulpe.webp',
    alt: 'Dos d’un t-shirt vert imprimé du poulpe d’Origin',
    url: instagramProfileUrl,
  },
];
