import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

// Serveur de fichiers pour les aperçus locaux et les hébergements par conteneur.
const site = new URL('./site/', import.meta.url);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function byteRange(request, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? '');
  if (!match) return undefined;
  const [, first, last] = match;
  const start = first ? Number(first) : size - Number(last);
  const end = first && last ? Math.min(Number(last), size - 1) : size - 1;
  if (!(first || last) || start < 0 || start > end) return 'invalid';
  return { start, end };
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  let path;
  try {
    path = new URL(request.url ?? '/', 'http://localhost').pathname;
  } catch {
    response.writeHead(400).end();
    return;
  }

  // Les noms publiés sont simples et ne nécessitent ni décodage ni réécriture.
  const allowed =
    /^\/(?:robots\.txt|llms\.txt|sitemap\.xml|404\.html|(?:clients\/[a-z-]+|mentions-legales)\/?|(?:assets|fonts)\/[\w.-]+)?$/;
  let file = allowed.test(path) ? path.slice(1) : '404.html';
  let status = file === '404.html' ? 404 : 200;
  if (!file || /^(?:clients\/|mentions-legales)/.test(file))
    file = file.replace(/\/?$/, '/') + 'index.html';
  if (file.startsWith('/')) file = file.slice(1);

  try {
    const bytes = await readFile(new URL('./' + file, site)).catch(
      async (error) => {
        if (!['ENOENT', 'EISDIR'].includes(error.code)) throw error;
        file = '404.html';
        status = 404;
        return readFile(new URL(file, site));
      },
    );
    const range = status === 200 ? byteRange(request, bytes.length) : undefined;
    if (range === 'invalid') {
      response
        .writeHead(416, { 'Content-Range': `bytes */${bytes.length}` })
        .end();
      return;
    }
    const body = range ? bytes.subarray(range.start, range.end + 1) : bytes;
    response
      .writeHead(range ? 206 : status, {
        'Content-Type': types[extname(file)] ?? 'application/octet-stream',
        'Content-Length': body.length,
        'Accept-Ranges': 'bytes',
        ...(range && {
          'Content-Range': `bytes ${range.start}-${range.end}/${bytes.length}`,
        }),
        'Cache-Control': file.startsWith('assets/')
          ? 'public, max-age=31536000, immutable'
          : 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      })
      .end(request.method === 'HEAD' ? undefined : body);
  } catch {
    response.writeHead(500).end();
  }
});

server.listen(Number(process.env.PORT ?? 3100), '0.0.0.0');
