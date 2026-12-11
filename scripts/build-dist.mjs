#!/usr/bin/env node
/**
 * Creates the distributable web bundle used by every release target:
 *
 *   dist/www  ->  a complete, self-contained copy of the app
 *                 (copied into the APK assets and into the Windows EXE)
 *
 * Also:
 *   - writes version.json for this build,
 *   - bumps the service-worker cache version,
 *   - regenerates the service-worker precache list from the real file tree,
 *   - prints a size report.
 *
 * Usage:
 *   node scripts/build-dist.mjs --version=1.0.42
 */

import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist', 'www');

const args = new Map(
  process.argv.slice(2).map((value) => {
    const [key, ...rest] = value.replace(/^--/, '').split('=');
    return [key, rest.join('=')];
  })
);

const version = args.get('version') || '0.0.0';
const buildNumber = args.get('build') || version.split('.').pop() || '0';
const commit = args.get('commit') || '';
const now = new Date();

/** Every runtime file the app needs. Nothing here is optional. */
const COPY_FILES = [
  'index.html',
  'manifest.json',
  'sw.js',
  'offline.html',
  'robots.txt',
  'sitemap.xml',
  'LICENSE',
];

const COPY_DIRS = ['assets', 'data'];

const IGNORE_DIRS = new Set(['node_modules', '.git', 'php', 'scripts', 'docs', 'android', 'electron', 'dist']);

async function walk(dir, base = dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (IGNORE_DIRS.has(entry.name)) continue;
      await walk(full, base, out);
    } else if (entry.isFile()) {
      out.push(path.relative(base, full).split(path.sep).join('/'));
    }
  }
  return out;
}

function humanSize(bytes) {
  if (bytes > 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / 1024).toFixed(0)} KB`;
}

async function main() {
  console.log(`Building web bundle for version ${version} (build ${buildNumber})`);

  await rm(DIST, { recursive: true, force: true });
  await mkdir(DIST, { recursive: true });

  for (const file of COPY_FILES) {
    await cp(path.join(ROOT, file), path.join(DIST, file));
  }
  for (const dir of COPY_DIRS) {
    await cp(path.join(ROOT, dir), path.join(DIST, dir), { recursive: true });
  }

  /* ----- version.json ------------------------------------------------- */
  const versionJson = {
    version,
    build: Number(buildNumber) || 0,
    built_at: now.toISOString().replace('T', ' ').slice(0, 19),
    commit: commit || null,
  };
  await writeFile(
    path.join(DIST, 'version.json'),
    JSON.stringify(versionJson, null, 2) + '\n',
    'utf8'
  );

  /* ----- service worker: cache version + precache list ---------------- */
  const files = (await walk(DIST))
    .filter((file) => file !== 'sw.js' && file !== 'version.json')
    .sort((a, b) => a.localeCompare(b, 'en'));

  const precache = [...files, 'version.json'].map((file) => `  ${JSON.stringify(file)}`).join(',\n');

  let sw = await readFile(path.join(DIST, 'sw.js'), 'utf8');
  sw = sw.replace(/const APP_VERSION = '[^']*';/, `const APP_VERSION = '${buildNumber}-${version}';`);
  sw = sw.replace(
    /const PRECACHE_URLS = \[[\s\S]*?\];/,
    `const PRECACHE_URLS = [\n${precache}\n];`
  );
  await writeFile(path.join(DIST, 'sw.js'), sw, 'utf8');

  /* ----- report ------------------------------------------------------- */
  let total = 0;
  for (const file of await walk(DIST)) {
    total += (await stat(path.join(DIST, file))).size;
  }
  console.log(`  files: ${files.length}, total: ${humanSize(total)}`);
  console.log(`  output: ${path.relative(ROOT, DIST)}`);
}

await main();
