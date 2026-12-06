# EPICC — Vitrine statique

Le site comprend l’accueil et les fiches projets Amafolia, Viandes des Sommets, Origin et Les Trois Sœurs. Le build produit du HTML, du CSS, des images WebP et un petit script pour l’animation du manifeste et la préparation du message de contact. Les pages se lisent et se parcourent aussi sans JavaScript.

```sh
npm ci
npm run build
npm start
```

L’aperçu écoute sur <http://localhost:3100>. Utilisez `PORT` si nécessaire. Pour modifier le contenu, éditez les fichiers dans `apps/web/app/content` et les composants de la vitrine dans `apps/web/app/components/vitrine`, puis relancez le build. Les images sources sont dans `apps/web/public/images`.

Le dossier **`dist/site`** suffit pour publier le site sur un hébergement statique. Configurez l’hébergement pour servir `index.html` dans les dossiers et utiliser `404.html` pour les pages inconnues. Le Dockerfile fournit aussi un serveur de fichiers sans dépendance applicative.

## GitHub Pages

Dans les paramètres du dépôt, sélectionnez **Pages → Build and deployment → Source → GitHub Actions**. Le workflow génère `dist/site` après les vérifications, y compris sur les pull requests. Un push sur `main` déclenche ensuite la publication à l’adresse fournie par GitHub Pages, par défaut <https://m4riin.github.io/epicc/>. Les variables Actions `VITRINE_LEGAL_NOTICE_URL`, `VITRINE_FACEBOOK_URL` et `VITRINE_LINKEDIN_URL` complètent les liens du pied de page. Le secret Actions `INSTAGRAM_ACCESS_TOKEN` active les dernières publications Instagram ; la vitrine est republiée chaque matin pour les tenir à jour.

Chaque push sur `main` génère aussi l’artefact **`site`** (dossier `dist/site`, site statique seul, conservé 90 jours), à télécharger depuis l’onglet Actions du run pour un déploiement manuel. Pour y fixer l’adresse publique du site, définissez la variable Actions `PUBLIC_SITE_URL`.

## Variables de build

Les variables publiques suivantes peuvent être fournies **au moment du build**.

- `PUBLIC_SITE_URL` définit l’adresse publique du site, avec son éventuel chemin de publication, par exemple `https://m4riin.github.io/epicc/`. Elle sert aux liens internes, aux URL canoniques, au partage social, aux données structurées et au sitemap. Sans adresse publique, les liens partent de la racine et le build omet les références absolues et le sitemap.
- `VITRINE_SIGNATURE_VIDEO_URL` et `VITRINE_PORTRAIT_VIDEO_URL` acceptent les URL HTTPS directes des deux vidéos. La vidéo de signature de l’accueil est embarquée dans le dépôt (`apps/web/public/videos`), avec une version 9:16 affichée sur mobile (jusqu’à 900 px) et sert de source par défaut ; l’URL la remplace. La vidéo de portrait utilise la couverture de la maquette quand son URL est absente.
- `VITRINE_LEGAL_NOTICE_URL` accepte l’URL HTTPS de la page des mentions légales. Sans elle, « Mentions légales » s’affiche dans le pied de page sans lien.
- `VITRINE_FACEBOOK_URL` et `VITRINE_LINKEDIN_URL` acceptent les URL HTTPS des pages Facebook et LinkedIn. Sans elles, le nom du réseau s’affiche sans lien. Le compte Instagram (`epicc.communication`) est défini dans `apps/web/app/content/instagram.ts`.
- `INSTAGRAM_ACCESS_TOKEN` (secret) accepte un jeton d’accès longue durée de l’API Instagram (connexion Instagram, permission `instagram_business_basic`) pour le compte professionnel `epicc.communication`. Le build télécharge alors les trois dernières publications illustrées. Sans jeton, ou si l’API ne répond pas, trois visuels du portfolio les remplacent. Le jeton expire au bout de 60 jours : renouvelez-le avant cette échéance.

## Formulaire de contact

Le formulaire envoie les demandes à [Web3Forms](https://web3forms.com). La clé d’accès, publique par conception, est définie dans `apps/web/app/components/vitrine/contact.tsx` ; l’adresse de réception se règle dans le tableau de bord Web3Forms. Sans JavaScript, Web3Forms affiche sa propre page de confirmation.

`npx playwright install chromium` installe le navigateur de test. `npm run check` vérifie le format, le lint, les types et la vitrine dans Chromium.
