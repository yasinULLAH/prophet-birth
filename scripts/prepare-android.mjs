#!/usr/bin/env node
/**
 * Prepares the Android project for a build:
 *   - copies dist/www  -> android/app/src/main/assets/www
 *   - copies the PWA launcher icons into the mipmap densities
 *
 * Run `node scripts/build-dist.mjs --version=x.y.z` first.
 */

import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const ANDROID = path.join(ROOT, 'android');
const APP = path.join(ANDROID, 'app', 'src', 'main');
const WWW_SRC = path.join(ROOT, 'dist', 'www');
const WWW_DEST = path.join(APP, 'assets', 'www');
const ICONS = path.join(ROOT, 'assets', 'icons');

const MIPMAPS = [
  ['mipmap-mdpi', 'icon-72.png'],
  ['mipmap-hdpi', 'icon-96.png'],
  ['mipmap-xhdpi', 'icon-128.png'],
  ['mipmap-xxhdpi', 'icon-144.png'],
  ['mipmap-xxxhdpi', 'icon-192.png'],
];

async function main() {
  await rm(WWW_DEST, { recursive: true, force: true });
  await mkdir(path.dirname(WWW_DEST), { recursive: true });
  await cp(WWW_SRC, WWW_DEST, { recursive: true });
  console.log(`  assets/www <- dist/www`);

  for (const [density, icon] of MIPMAPS) {
    const dir = path.join(APP, 'res', density);
    await mkdir(dir, { recursive: true });
    await cp(path.join(ICONS, icon), path.join(dir, 'ic_launcher.png'));
  }
  console.log(`  launcher icons copied (${MIPMAPS.length} densities)`);

  // A 512px copy is also shipped as a plain drawable for the splash screen.
  const drawable = path.join(APP, 'res', 'drawable-nodpi');
  await mkdir(drawable, { recursive: true });
  await cp(path.join(ICONS, 'icon-512.png'), path.join(drawable, 'splash_logo.png'));
  console.log(`  splash logo copied`);
}

await main();
