import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  portfolioPublications,
  type InstagramPublication,
} from '../apps/web/app/content/instagram';

const displayedPublications = 3;
const longestCaption = 120;

type InstagramMedia = {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
};

export async function latestInstagramPublications(folder: string) {
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (!accessToken) return portfolioPublications;
  try {
    return await downloadLatestPublications(accessToken, folder);
  } catch (error) {
    console.warn(
      `Publications Instagram indisponibles, le portfolio les remplace : ${(error as Error).message}`,
    );
    return portfolioPublications;
  }
}

export async function downloadLatestPublications(
  accessToken: string,
  folder: string,
) {
  const pictured = (await fetchRecentMedia(accessToken))
    .flatMap(withPreview)
    .slice(0, displayedPublications);
  if (pictured.length < displayedPublications)
    throw new Error(
      `le compte a moins de ${displayedPublications} publications illustrées`,
    );
  await mkdir(folder, { recursive: true });
  return Promise.all(
    pictured.map((media) => downloadPublication(media, folder)),
  );
}

async function fetchRecentMedia(accessToken: string) {
  const url = new URL('https://graph.instagram.com/me/media');
  url.search = new URLSearchParams({
    fields: 'id,caption,media_type,media_url,thumbnail_url,permalink',
    limit: '12',
    access_token: accessToken,
  }).toString();
  const { data } = (await (await fetchOk(url)).json()) as {
    data: InstagramMedia[];
  };
  return data;
}

async function fetchOk(url: URL) {
  const response = await fetch(url);
  if (!response.ok)
    throw new Error(`${url.hostname} a répondu ${response.status}`);
  return response;
}

function withPreview(media: InstagramMedia) {
  const preview =
    media.media_type === 'VIDEO' ? media.thumbnail_url : media.media_url;
  return preview ? [{ ...media, preview: new URL(preview) }] : [];
}

async function downloadPublication(
  media: InstagramMedia & { preview: URL },
  folder: string,
): Promise<InstagramPublication> {
  const file = join(folder, `instagram-${media.id}.jpg`);
  const image = await (await fetchOk(media.preview)).arrayBuffer();
  await writeFile(file, new Uint8Array(image));
  return { file, alt: altTextOf(media.caption), url: media.permalink };
}

function altTextOf(caption: string | undefined) {
  const firstLine = caption?.split('\n')[0]?.trim();
  if (!firstLine) return 'Publication Instagram d’EPICC';
  const summary =
    firstLine.length > longestCaption
      ? `${firstLine.slice(0, longestCaption).trimEnd()}…`
      : firstLine;
  return `Publication Instagram : ${summary}`;
}
