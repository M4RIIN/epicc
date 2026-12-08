import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { renderToStaticMarkup } from 'react-dom/server';
import { Fragment, type ReactNode } from 'react';
import sharp from 'sharp';
import {
  VitrineMedia,
  type VitrineImage,
} from '../apps/web/app/components/vitrine/media';
import Amafolia from '../apps/web/app/routes/amafolia';
import ClubDesBiches from '../apps/web/app/routes/club-des-biches';
import Gascons, { type GasconsCapsules } from '../apps/web/app/routes/gascons';
import Home from '../apps/web/app/routes/home';
import { instagramProfileUrl } from '../apps/web/app/content/instagram';
import { defaultSocialLinks } from '../apps/web/app/content/social';
import LegalNotice from '../apps/web/app/routes/legal-notice';
import Origin from '../apps/web/app/routes/origin';
import UnderConstruction from '../apps/web/app/routes/under-construction';
import TroisSoeurs from '../apps/web/app/routes/trois-soeurs';
import ViandesDesSommets from '../apps/web/app/routes/viandes-des-sommets';
import {
  legalNoticeDescription,
  legalNoticePath,
  legalNoticeTitle,
} from '../apps/web/app/content/legal-notice';
import {
  homeDescription,
  homeStructuredData,
  homeTitle,
  llmsText,
} from '../apps/web/app/services/seo';
import {
  amafolia,
  clubDesBiches,
  gascons,
  getPublicSiteUrl,
  origin as originProject,
  projectStructuredData,
  troisSoeurs as troisSoeursProject,
  underConstructionProjects,
  viandesDesSommets,
} from '../apps/web/app/site';

const root = fileURLToPath(new URL('../', import.meta.url));
const publicFiles = join(root, 'apps/web/public');
const dist = join(root, 'dist');
const output = join(dist, 'site');
const { origin, pathname } = getPublicSiteUrl() ?? { origin: '', pathname: '' };
const basePath = pathname.replace(/\/+$/, '');
const baseUrl = origin + basePath;
const homePath = `${basePath}/`;

await rm(dist, { recursive: true, force: true });
await mkdir(join(output, 'assets'), { recursive: true });
await cp(join(publicFiles, 'fonts'), join(output, 'fonts'), {
  recursive: true,
});
await cp(join(publicFiles, '.htaccess'), join(output, '.htaccess'));

async function writeAsset(
  name: string,
  extension: string,
  content: Uint8Array,
) {
  const hash = createHash('sha256').update(content).digest('hex').slice(0, 12);
  const path = `/assets/${name}-${hash}.${extension}`;
  await writeFile(join(output, path), content);
  return basePath + path;
}

async function bundledVideo(name: string) {
  return writeAsset(
    name,
    'mp4',
    await readFile(join(publicFiles, `videos/${name}.mp4`)),
  );
}

async function stylesheet(name: string, specific: string) {
  const result = await build({
    stdin: {
      contents: `@import './styles.css'; @import './components/vitrine/${specific}.css';`,
      loader: 'css',
      resolveDir: join(root, 'apps/web/app'),
    },
    bundle: true,
    minify: true,
    write: false,
    external: ['../fonts/*'],
  });
  return writeAsset(name, 'css', result.outputFiles[0]!.contents);
}

async function browserScript(name: string, entry: string) {
  const result = await build({
    entryPoints: [join(root, 'apps/web/app', entry)],
    bundle: true,
    minify: true,
    target: 'es2022',
    write: false,
  });
  return writeAsset(name, 'js', result.outputFiles[0]!.contents);
}

function publicHttpsUrl(value: string | undefined, subject: string) {
  if (!value?.trim()) return undefined;
  const url = new URL(value.trim());
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error(`${subject} exige une URL HTTPS publique.`);
  }
  return url.href;
}

const bundledSignatureVideo = await writeAsset(
  'signature',
  'mp4',
  await readFile(join(publicFiles, 'videos/signature-page-accueil.mp4')),
);

const bundledSignatureMobileVideo = await writeAsset(
  'signature-mobile',
  'mp4',
  await readFile(join(publicFiles, 'videos/signature-page-accueil-mobile.mp4')),
);

const films = {
  signatureMobile: bundledSignatureMobileVideo,
  signature:
    publicHttpsUrl(
      process.env.VITRINE_SIGNATURE_VIDEO_URL,
      'Les vidéos de la vitrine',
    ) ?? bundledSignatureVideo,
  portrait: publicHttpsUrl(
    process.env.VITRINE_PORTRAIT_VIDEO_URL,
    'Les vidéos de la vitrine',
  ),
};
const socialLinks = {
  facebook:
    publicHttpsUrl(process.env.VITRINE_FACEBOOK_URL, 'La page Facebook') ??
    defaultSocialLinks.facebook,
  linkedin:
    publicHttpsUrl(process.env.VITRINE_LINKEDIN_URL, 'La page LinkedIn') ??
    defaultSocialLinks.linkedin,
};
const profileUrls = [
  socialLinks.facebook,
  instagramProfileUrl,
  socialLinks.linkedin,
].filter((url): url is string => Boolean(url));
const contactFilm = await writeAsset(
  'contact-epicc',
  'mp4',
  await readFile(join(publicFiles, 'videos/contact-epicc.mp4')),
);
const troisSoeursVideos = {
  reportage: await writeAsset(
    'trois-soeurs-reportage',
    'mp4',
    await readFile(join(publicFiles, 'videos/trois-soeurs-reportage.mp4')),
  ),
  macros: await writeAsset(
    'trois-soeurs-macros',
    'mp4',
    await readFile(join(publicFiles, 'videos/trois-soeurs-macros.mp4')),
  ),
  interview: publicHttpsUrl(
    process.env.VITRINE_TROIS_SOEURS_INTERVIEW_VIDEO_URL,
    'La vidéo d’interview des Trois Sœurs',
  ),
};
const bichenessFilm = await writeAsset(
  'club-des-biches-bicheness',
  'mp4',
  await readFile(join(publicFiles, 'videos/club-des-biches-bicheness.mp4')),
);
const clubDesBichesScript = await browserScript(
  'club-des-biches',
  'club-des-biches.ts',
);
const amafoliaFilm = await writeAsset(
  'amafolia-video',
  'mp4',
  await readFile(join(publicFiles, 'videos/amafolia-video.mp4')),
);
const gasconsFilm = await bundledVideo('gascons-1997');
const gasconsCapsules: GasconsCapsules = {
  quentin: await bundledVideo('gascons-quentin'),
  nicolas: await bundledVideo('gascons-nicolas'),
  daniel: await bundledVideo('gascons-daniel'),
};
const clientFilmsScript = await browserScript(
  'films-clients',
  'client-films.ts',
);
const gasconsScript = await browserScript('gascons', 'gascons.ts');
const clientProjects = [
  {
    metadata: amafolia,
    content: <Amafolia homePath={homePath} film={amafoliaFilm} />,
    supplementaryScript: clientFilmsScript,
  },
  {
    metadata: gascons,
    content: (
      <Gascons
        homePath={homePath}
        film={gasconsFilm}
        capsules={gasconsCapsules}
      />
    ),
    supplementaryScript: gasconsScript,
  },
  {
    metadata: viandesDesSommets,
    content: <ViandesDesSommets homePath={homePath} />,
  },
  { metadata: originProject, content: <Origin homePath={homePath} /> },
  {
    metadata: troisSoeursProject,
    content: <TroisSoeurs homePath={homePath} videos={troisSoeursVideos} />,
  },
  {
    metadata: clubDesBiches,
    content: <ClubDesBiches homePath={homePath} film={bichenessFilm} />,
    supplementaryScript: clubDesBichesScript,
  },
];
const underConstructionPages = underConstructionProjects.map((metadata) => ({
  metadata,
  content: <UnderConstruction homePath={homePath} name={metadata.name} />,
}));
const [homeCss, projectCss, legalNoticeCss, script, filmScript] =
  await Promise.all([
    stylesheet('accueil', 'vitrine'),
    stylesheet('projet', 'client-project'),
    stylesheet('mentions-legales', 'legal-notice'),
    browserScript('vitrine', 'enhancements.ts'),
    films.signature || films.portrait
      ? browserScript('films', 'vitrine-films.ts')
      : undefined,
  ]);

const home = (
  <Home
    basePath={basePath}
    films={films}
    legalNoticePath={basePath + legalNoticePath}
    socialLinks={socialLinks}
    contactFilm={contactFilm}
  />
);
const icon = await writeAsset(
  'epicc-icone',
  'png',
  await readFile(join(publicFiles, 'images/vitrine/epicc-icone.png')),
);
const requestedImages = new Map<string, number>();
const homeCover = {
  file: 'OpeningSignature.png',
  alt: 'Chloé signe la vitrine d’un restaurant.',
};
const covers = [
  homeCover.file,
  ...clientProjects.map(({ metadata }) => metadata.cover.file),
];
renderToStaticMarkup(
  <VitrineMedia
    resolve={(file, width = 0) => {
      requestedImages.set(
        file,
        Math.max(width, requestedImages.get(file) ?? 0),
      );
      return { image: 'data:,' };
    }}
  >
    {home}
    {[...clientProjects, ...underConstructionPages].map(
      ({ metadata, content }) => (
        <Fragment key={metadata.path}>{content}</Fragment>
      ),
    )}
  </VitrineMedia>,
);

async function optimizeImage(
  file: string,
  displayWidth: number,
): Promise<VitrineImage> {
  const source = join(
    publicFiles,
    'images',
    file.includes('/') ? file : `vitrine/${file}`,
  );
  const name = parse(file).name.toLowerCase();
  if (file.endsWith('.svg')) {
    return { image: await writeAsset(name, 'svg', await readFile(source)) };
  }
  const image = sharp(source, { animated: true });
  const metadata = await image.metadata();
  const maximum = Math.min(
    metadata.width,
    1920,
    Math.max(640, Math.ceil(displayWidth * 2)),
  );
  const widths = [320, 640, 960, 1280]
    .filter((width) => width <= maximum * 0.9)
    .concat(maximum);
  const sources = [];
  for (const width of widths) {
    const content = await image
      .clone()
      .resize({ width })
      .webp({ quality: 85, alphaQuality: 100, effort: 4 })
      .toBuffer();
    sources.push({
      width,
      src: await writeAsset(`${name}-${width}`, 'webp', content),
    });
  }
  const best = covers.includes(file)
    ? sources.at(-1)!
    : (sources.find(({ width }) => width >= displayWidth) ?? sources.at(-1)!);
  return { image: best.src, sources };
}

const images = new Map<string, VitrineImage>();
for (const [file, width] of requestedImages)
  images.set(file, await optimizeImage(file, width));
function imageFor(file: string) {
  const image = images.get(file);
  if (!image) throw new Error(`Visuel introuvable : ${file}`);
  return image;
}

const googleTagManagerScript = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`;

type Page = {
  path: string;
  title: string;
  description: string;
  css: string;
  supplementaryScript?: string;
  cover?: { file: string; alt: string };
  structuredData?: object;
  indexable?: boolean;
  content: ReactNode;
};

function renderPage({
  path,
  title,
  description,
  css,
  supplementaryScript,
  cover,
  structuredData,
  indexable = true,
  content,
}: Page) {
  const url = baseUrl && path !== '/404.html' ? baseUrl + path : null;
  const image = origin && cover && origin + imageFor(cover.file).image;
  return (
    '<!doctype html>\n' +
    renderToStaticMarkup(
      <html lang="fr">
        <head>
          <meta charSet="utf-8" />
          <script
            async
            src="https://www.googletagmanager.com/gtm.js?id=GTM-5FX66FJW"
          />
          <script
            dangerouslySetInnerHTML={{ __html: googleTagManagerScript }}
          />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{title}</title>
          <meta name="description" content={description} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="EPICC" />
          <meta property="og:locale" content="fr_FR" />
          <meta
            name="twitter:card"
            content={image ? 'summary_large_image' : 'summary'}
          />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
          {url && <link rel="canonical" href={url} />}
          {url && <link rel="alternate" hrefLang="fr-FR" href={url} />}
          {url && <link rel="alternate" hrefLang="x-default" href={url} />}
          {path === '/' && (
            <>
              <meta name="geo.region" content="FR-31" />
              <meta name="geo.placename" content="Toulouse" />
              <meta name="author" content="Chloé Catala" />
            </>
          )}
          {url && <meta property="og:url" content={url} />}
          {image && cover && (
            <>
              <meta property="og:image" content={image} />
              <meta property="og:image:alt" content={cover.alt} />
              <meta name="twitter:image" content={image} />
            </>
          )}
          {structuredData && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(structuredData).replaceAll(
                  '<',
                  '\\u003c',
                ),
              }}
            />
          )}
          <meta
            name="robots"
            content={
              path === '/404.html' || !indexable
                ? 'noindex'
                : 'index, follow, max-image-preview:large'
            }
          />
          <link rel="icon" href={icon} type="image/png" sizes="64x64" />
          <link rel="stylesheet" href={css} />
          <script type="module" src={script} />
          {supplementaryScript && (
            <script type="module" src={supplementaryScript} />
          )}
        </head>
        <body>
          <a className="skip-link" href="#contenu">
            Aller au contenu
          </a>
          <VitrineMedia resolve={imageFor}>{content}</VitrineMedia>
          <img
            className="epicc-pointer-logo"
            src={icon}
            alt=""
            width={40}
            height={40}
          />
        </body>
      </html>,
    )
  );
}

await writeFile(
  join(output, 'index.html'),
  renderPage({
    path: '/',
    title: homeTitle,
    description: homeDescription,
    css: homeCss,
    content: home,
    ...(filmScript && { supplementaryScript: filmScript }),
    cover: homeCover,
    ...(baseUrl && {
      structuredData: homeStructuredData(baseUrl, profileUrls),
    }),
  }),
);
for (const { metadata, content, ...pageExtras } of clientProjects) {
  const directory = join(output, metadata.path);
  await mkdir(directory, { recursive: true });
  await writeFile(
    join(directory, 'index.html'),
    renderPage({
      ...metadata,
      ...pageExtras,
      css: projectCss,
      content,
      ...(baseUrl && {
        structuredData: projectStructuredData(
          baseUrl,
          origin + imageFor(metadata.cover.file).image,
          metadata,
        ),
      }),
    }),
  );
}
for (const { metadata, content } of underConstructionPages) {
  const directory = join(output, metadata.path);
  await mkdir(directory, { recursive: true });
  await writeFile(
    join(directory, 'index.html'),
    renderPage({ ...metadata, css: projectCss, content, indexable: false }),
  );
}
const legalNoticeDirectory = join(output, legalNoticePath);
await mkdir(legalNoticeDirectory, { recursive: true });
await writeFile(
  join(legalNoticeDirectory, 'index.html'),
  renderPage({
    path: legalNoticePath,
    title: legalNoticeTitle,
    description: legalNoticeDescription,
    css: legalNoticeCss,
    content: <LegalNotice homePath={homePath} />,
  }),
);
await writeFile(
  join(output, '404.html'),
  renderPage({
    path: '/404.html',
    title: 'Page introuvable | EPICC',
    description: 'La page demandée est introuvable.',
    css: homeCss,
    content: (
      <main id="contenu" className="error-page">
        <h1>Page introuvable</h1>
        <a href={homePath}>Revenir à l’accueil</a>
      </main>
    ),
  }),
);

await writeFile(
  join(output, 'robots.txt'),
  `User-agent: *\nAllow: /\n${baseUrl ? `Sitemap: ${baseUrl}/sitemap.xml\n` : ''}`,
);
if (baseUrl) {
  const paths = [
    '/',
    ...clientProjects.map(({ metadata }) => metadata.path),
    legalNoticePath,
  ];
  const urls = paths
    .map((path) => `<url><loc>${baseUrl}${path}</loc></url>`)
    .join('');
  await writeFile(
    join(output, 'llms.txt'),
    llmsText(
      baseUrl,
      clientProjects.map(({ metadata }) => metadata),
    ),
  );
  await writeFile(
    join(output, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`,
  );
}

await cp(join(root, 'tools/serve-site.mjs'), join(dist, 'serve.mjs'));
console.log(
  `Vitrine générée dans dist/site : ${images.size} visuels optimisés.`,
);
