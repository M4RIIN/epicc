export const legalNoticePath = '/mentions-legales/';

export const legalNoticeTitle = 'Mentions légales | EPICC';

export const legalNoticeDescription =
  'Mentions légales du site EPICC : éditeur, hébergement, propriété intellectuelle, données personnelles et contact.';

const toBeCompleted = 'Information à compléter par l’éditrice du site.';

export type LegalSection = {
  title: string;
  paragraphs: readonly string[];
};

export const legalSections: readonly LegalSection[] = [
  {
    title: 'Éditeur du site',
    paragraphs: [
      'Le site epiccommunication.fr est édité par EPICC, activité de communication et d’identité visuelle de Chloé Catala, basée à Toulouse.',
      `Forme juridique, numéro SIRET et adresse du siège : ${toBeCompleted}`,
      'Directrice de la publication : Chloé Catala.',
    ],
  },
  {
    title: 'Conception du site',
    paragraphs: ['Site conçu et développé par Nicolas Marin.'],
  },
  {
    title: 'Hébergement',
    paragraphs: [`Nom et adresse de l’hébergeur : ${toBeCompleted}`],
  },
  {
    title: 'Propriété intellectuelle',
    paragraphs: [
      'Les textes, photographies, vidéos, logos et identités visuelles présentés sur ce site sont protégés par le droit d’auteur. Les créations réalisées pour les clients d’EPICC restent la propriété de leurs titulaires respectifs.',
      'Toute reproduction ou réutilisation, totale ou partielle, sans autorisation écrite préalable est interdite.',
    ],
  },
  {
    title: 'Données personnelles',
    paragraphs: [
      'Les informations saisies dans le formulaire de contact (nom, prénom, adresse e-mail et message) servent uniquement à répondre à votre demande. Elles sont transmises par le service Web3Forms et ne sont ni vendues ni cédées.',
      'Le flux des publications Instagram est fourni par le service Elfsight, qui peut déposer des cookies ou traceurs depuis votre navigateur.',
      'Conformément au RGPD, vous disposez d’un droit d’accès, de rectification et de suppression de vos données : écrivez à contact@epiccommunication.fr.',
    ],
  },
  {
    title: 'Contact',
    paragraphs: ['Pour toute question : contact@epiccommunication.fr.'],
  },
];
