import { googleTagManagerId } from '../content/consent';
import type { ConsentChoice } from './choice';

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

const googleCookiePattern = /^(_ga|_gid|_gat|_gcl)/;

const loaded = { analytics: false, media: false };

const gtag = function () {
  // eslint-disable-next-line prefer-rest-params -- Google Tag Manager exige l'objet arguments dans le dataLayer
  window.dataLayer.push(arguments);
} as (...parameters: unknown[]) => void;

function loadScript(source: string) {
  const script = document.createElement('script');
  script.async = true;
  script.src = source;
  document.head.append(script);
}

function loadGoogleTagManager() {
  window.dataLayer = window.dataLayer || [];
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });
  gtag('consent', 'update', { analytics_storage: 'granted' });
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  loadScript(
    `https://www.googletagmanager.com/gtm.js?id=${googleTagManagerId}`,
  );
}

function loadInstagramFeeds() {
  for (const feed of document.querySelectorAll<HTMLElement>(
    '[data-consent-media]',
  )) {
    const { platformScript, appClass } = feed.dataset;
    if (!platformScript || !appClass) continue;
    const app = document.createElement('div');
    app.className = appClass;
    app.setAttribute('data-elfsight-app-lazy', '');
    feed.replaceChildren(app);
    loadScript(platformScript);
  }
}

function parentDomains(hostname: string) {
  const labels = hostname.split('.');
  return labels.slice(0, -1).map((_, index) => labels.slice(index).join('.'));
}

function deleteGoogleCookies() {
  const expired = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0]!.trim();
    if (!googleCookiePattern.test(name)) continue;
    document.cookie = `${name}=; ${expired}`;
    for (const domain of parentDomains(location.hostname))
      document.cookie = `${name}=; ${expired}; domain=${domain}`;
  }
}

function revokeLoadedServices(choice: ConsentChoice) {
  const analyticsRevoked = loaded.analytics && !choice.analytics;
  const mediaRevoked = loaded.media && !choice.media;
  if (!analyticsRevoked && !mediaRevoked) return;
  if (analyticsRevoked) deleteGoogleCookies();
  location.reload();
}

export function applyConsent(choice: ConsentChoice) {
  revokeLoadedServices(choice);
  if (choice.analytics && !loaded.analytics) {
    loaded.analytics = true;
    loadGoogleTagManager();
  }
  if (choice.media && !loaded.media) {
    loaded.media = true;
    loadInstagramFeeds();
  }
}
