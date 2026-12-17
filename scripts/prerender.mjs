import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverEntryPath = path.join(rootDir, 'dist-server', 'entry-server.js');

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const { render, ALL_STATIC_ROUTES } = await import(pathToFileURL(serverEntryPath).href);

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHeadTags(meta) {
  const t = escapeAttr(meta.title);
  const d = escapeAttr(meta.description);
  const c = escapeAttr(meta.canonical);
  const img = escapeAttr(meta.ogImage);

  const schemaScripts = (meta.jsonLd || [])
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join('\n    ');

  return [
    `<link rel="canonical" href="${c}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Bridl360" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:url" content="${c}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t}" />`,
    `<meta name="twitter:description" content="${d}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    schemaScripts,
  ]
    .filter(Boolean)
    .join('\n    ');
}

function renderDocument(routePath) {
  const { html, meta } = render(routePath);
  let out = template;

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(meta.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
  );
  out = out.replace('</head>', `    ${buildHeadTags(meta)}\n  </head>`);
  out = out.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  return out;
}

for (const route of ALL_STATIC_ROUTES) {
  const docHtml = renderDocument(route);
  const targetFile =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.replace(/^\//, ''), 'index.html');
  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, docHtml, 'utf-8');
  console.log('Pre-rendered:', route, '->', path.relative(distDir, targetFile));
}

// Real 404 page (served with HTTP 404 by Vercel when no catch-all rewrite exists)
const notFoundHtml = template
  .replace(/<title>[\s\S]*?<\/title>/, '<title>Page Not Found | Bridl360</title>')
  .replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>')
  .replace(
    '<div id="root"></div>',
    '<div id="root"><main style="max-width:640px;margin:80px auto;padding:24px;font-family:sans-serif;text-align:center;"><h1>404 — Page Not Found</h1><p>The page you requested does not exist on Bridl360.</p><p><a href="/" style="color:#103492;font-weight:600;">Return to Bridl360 Home</a></p></main></div>',
  );
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
console.log('Generated: 404.html');
