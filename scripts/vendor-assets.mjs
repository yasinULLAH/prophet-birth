#!/usr/bin/env node
/**
 * Downloads the third-party libraries and web fonts that index.html used to
 * load from public CDNs (unpkg, jsDelivr, Google Fonts) into `assets/vendor`
 * and `assets/fonts`, so the app works with **zero network access** inside the
 * Android APK and the Windows desktop build.
 *
 * Run once after changing a library version:
 *
 *     node scripts/vendor-assets.mjs
 *
 * The downloaded files are committed to the repository; the release workflow
 * never needs to run this script.
 */

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const VENDOR = path.join(ROOT, 'assets', 'vendor');
const FONTS = path.join(ROOT, 'assets', 'fonts');

const CHROME_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

/** Subsets we actually need: Arabic content plus Latin UI. */
const KEEP_SUBSETS = new Set(['arabic', 'latin', 'latin-ext']);

async function download(url, referer) {
  const res = await fetch(url, {
    headers: {
      'user-agent': CHROME_UA,
      accept: '*/*',
      referer: referer || url,
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function save(file, data) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, data);
  console.log(`  + ${path.relative(ROOT, file).replace(/\\/g, '/')} (${(data.length / 1024).toFixed(1)} KB)`);
}

/* ------------------------------------------------------------------ *
 * 1. Leaflet (Qibla map)
 * ------------------------------------------------------------------ */
const LEAFLET_VERSION = '1.9.4';
const LEAFLET_BASE = `https://unpkg.com/leaflet@${LEAFLET_VERSION}/dist`;

async function vendorLeaflet() {
  console.log('\nLeaflet', LEAFLET_VERSION);
  const dir = path.join(VENDOR, 'leaflet');

  await save(path.join(dir, 'leaflet.js'), await download(`${LEAFLET_BASE}/leaflet.js`));
  await save(path.join(dir, 'leaflet.css'), await download(`${LEAFLET_BASE}/leaflet.css`));

  // The CSS references ./images/*.png for the layer control and the marker.
  const images = [
    'layers.png',
    'layers-2x.png',
    'marker-icon.png',
    'marker-icon-2x.png',
    'marker-shadow.png',
  ];
  for (const name of images) {
    await save(path.join(dir, 'images', name), await download(`${LEAFLET_BASE}/images/${name}`));
  }
}

/* ------------------------------------------------------------------ *
 * 2. d3 + d3-flextree + d3-org-chart (family tree)
 * ------------------------------------------------------------------ */
async function vendorD3() {
  console.log('\nd3 family tree libraries');
  const dir = path.join(VENDOR, 'd3');

  const files = [
    ['d3.min.js', 'https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js'],
    ['d3-flextree.js', 'https://cdn.jsdelivr.net/npm/d3-flextree@2.1.2/build/d3-flextree.js'],
    ['d3-org-chart.min.js', 'https://cdn.jsdelivr.net/npm/d3-org-chart@3.1.1/build/d3-org-chart.min.js'],
  ];

  for (const [name, url] of files) {
    await save(path.join(dir, name), await download(url));
  }
}

/* ------------------------------------------------------------------ *
 * 3. Google Fonts (Amiri, Inter, Noto Naskh Arabic)
 * ------------------------------------------------------------------ */
const FONT_CSS_URL =
  'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700' +
  '&family=Inter:wght@400;500;600;700' +
  '&family=Noto+Naskh+Arabic:wght@400;600;700' +
  '&display=swap';

async function vendorFonts() {
  console.log('\nGoogle Fonts (Amiri, Inter, Noto Naskh Arabic)');
  await mkdir(FONTS, { recursive: true });

  const css = (await download(FONT_CSS_URL)).toString('utf8');
  const chunks = css.split(/(?=\/\*)/);

  let out = '/* Bundled locally by scripts/vendor-assets.mjs - no network needed. */\n';
  let kept = 0;
  let skipped = 0;

  for (const chunk of chunks) {
    const subsetMatch = chunk.match(/^\/\*\s*([a-z0-9-]+)\s*\*\/\s*/i);
    const subset = subsetMatch ? subsetMatch[1].toLowerCase() : '';
    const isFace = chunk.includes('@font-face');

    if (isFace && subset && !KEEP_SUBSETS.has(subset)) {
      skipped++;
      continue;
    }
    if (!isFace) {
      out += chunk;
      continue;
    }

    let rewritten = chunk;
    const urls = [...chunk.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)];
    for (const [whole, url] of urls) {
      const familyMatch = chunk.match(/font-family:\s*'([^']+)'/);
      const family = (familyMatch ? familyMatch[1] : 'font').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const ext = path.extname(new URL(url).pathname) || '.woff2';
      const fileName = `${family}-${path.basename(new URL(url).pathname, ext)}${ext}`;
      const data = await download(url, FONT_CSS_URL);
      await save(path.join(FONTS, fileName), data);
      rewritten = rewritten.split(whole).join(`url('./${fileName}')`);
      kept++;
    }
    out += rewritten;
    if (!out.endsWith('\n')) out += '\n';
  }

  await save(path.join(FONTS, 'fonts.css'), Buffer.from(out, 'utf8'));
  console.log(`  faces kept: ${kept}, subsets skipped: ${skipped}`);
}

/* ------------------------------------------------------------------ */

await vendorLeaflet();
await vendorD3();
await vendorFonts();
console.log('\nDone. Now point index.html at assets/vendor/* and assets/fonts/fonts.css.');
