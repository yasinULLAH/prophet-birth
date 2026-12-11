#!/usr/bin/env node
/**
 * Prepares the Electron project for a build:
 *   - copies dist/www -> electron/www (bundled inside the .exe)
 *   - copies the 512 px app icon -> electron/build/icon.png
 *
 * Run `node scripts/build-dist.mjs --version=x.y.z` first.
 */

import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const ELECTRON = path.join(ROOT, 'electron');
const WWW_SRC = path.join(ROOT, 'dist', 'www');
const WWW_DEST = path.join(ELECTRON, 'www');

async function main() {
  await rm(WWW_DEST, { recursive: true, force: true });
  await cp(WWW_SRC, WWW_DEST, { recursive: true });
  console.log('  electron/www <- dist/www');

  await mkdir(path.join(ELECTRON, 'build'), { recursive: true });
  await cp(
    path.join(ROOT, 'assets', 'icons', 'icon-512.png'),
    path.join(ELECTRON, 'build', 'icon.png')
  );
  console.log('  electron/build/icon.png');
}

await main();
