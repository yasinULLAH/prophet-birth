#!/usr/bin/env node
/**
 * Generates the GitHub Release description (release-notes.md).
 *
 * Usage:
 *   node scripts/release-notes.mjs \
 *     --version=1.0.42 --build=42 --commit=abc1234 \
 *     --apk=dist/apk/Prophet-Hub-1.0.42.apk \
 *     --exe=dist/exe/Prophet-Hub-1.0.42-portable-x64.exe \
 *     --out=release-notes.md
 */

import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

const args = new Map(
  process.argv.slice(2).map((value) => {
    const [key, ...rest] = value.replace(/^--/, '').split('=');
    return [key, rest.join('=')];
  })
);

const version = args.get('version') || '0.0.0';
const build = args.get('build') || version.split('.').pop() || '0';
const commit = (args.get('commit') || '').slice(0, 7);
const apkPath = args.get('apk') || '';
const exePath = args.get('exe') || '';
const outPath = path.resolve(ROOT, args.get('out') || 'release-notes.md');

const REPO_URL = 'https://github.com/yasinULLAH/prophet-birth';
const RELEASES_URL = `${REPO_URL}/releases`;
const DOWNLOAD_BASE = `${REPO_URL}/releases/download/v${version}`;
const TAG = `v${version}`;

function git(argsList) {
  try {
    return execFileSync('git', argsList, { cwd: ROOT, encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

async function describe(file) {
  if (!file) return null;
  try {
    const info = await stat(file);
    const hash = createHash('sha256').update(await readFile(file)).digest('hex');
    return { name: path.basename(file), size: info.size, hash };
  } catch {
    return null;
  }
}

function formatSize(bytes) {
  if (!bytes) return '';
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function changelog() {
  const previousTag = git(['describe', '--tags', '--abbrev=0', '--match', 'v1.0.*']);
  const range = previousTag ? `${previousTag}..HEAD` : '';
  const logArgs = ['log', '--no-merges', '--pretty=format:%s (%h)'];
  if (range) logArgs.push(range);
  else logArgs.push('-n', '25');

  const lines = git(logArgs)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => !/^Merge /i.test(line));

  const unique = [...new Set(lines)].slice(0, 30);
  if (!unique.length) return '- Maintenance build.';
  return unique.map((line) => `- ${line}`).join('\n');
}

const apk = await describe(apkPath);
const exe = await describe(exePath);

const apkLink = apk ? `[${apk.name}](${DOWNLOAD_BASE}/${apk.name})` : '—';
const exeLink = exe ? `[${exe.name}](${DOWNLOAD_BASE}/${exe.name})` : '—';

const downloads = [
  '| Platform | File | Size | How to install |',
  '|---|---|---|---|',
  `| **Android** (7.0 and newer) | ${apkLink} | ${formatSize(apk?.size)} | Download → tap the file → allow *Install unknown apps* → **Install** → open. |`,
  `| **Windows** (10/11, 64-bit) | ${exeLink} | ${formatSize(exe?.size)} | Download → run the \`.exe\`. Nothing is installed; no admin rights are needed. |`,
].join('\n');

const checksums = [apk, exe]
  .filter(Boolean)
  .map((file) => `| \`${file.name}\` | \`${file.hash}\` |`)
  .join('\n');

const body = `# 🕌 Prophet Muhammad ﷺ Islamic Hub — v${version}

<span>Build <b>${build}</b> · commit <code>${commit || 'local'}</code> · ${new Date().toISOString().slice(0, 10)}</span>

A **complete, fully offline** Islamic companion app: Seerah timeline, prayer times & Qibla, Hijri calendar, Zakat calculator, Tasbih, 65 Hadiths, 58 Adhkar, 24 Duas, 6 Kalimas, 99 + 99 Names, 20 Quran verses — with **340 bundled studio Arabic audio clips**. No account, no ads, no tracking, no server. Everything works in airplane mode.

## ⬇️ Downloads

${downloads}

## ✨ What's in this build

- **Runs fully offline** — every page, every MP3 and every icon is inside the file you download.
- **Full screen** — the APK opens immersive (system bars hidden, swipe to peek) and the EXE opens maximised in full screen.
- **Your data stays on your device** — bookmarks, Tasbih counts, prayer log, saved cities and settings live in local storage, with JSON backup/restore.
- **Four languages**: اردو · English · العربية · Bahasa Indonesia.

## 📱 Android — install steps

1. Download **${apk?.name || 'the APK'}** from the table above (or from the *Assets* section at the bottom of this release).
2. Open the downloaded file. Android may ask to allow installs from your browser or file manager — allow it for this one file.
3. Tap **Install**, then **Open**. No internet is required after the APK is installed.

> Requires **Android 7.0 (API 24) or newer**, arm64 and x86_64 devices. Location permission is optional (used only for GPS prayer times and the Qibla compass — you can pick from 70 built-in cities instead).

## 💻 Windows — run steps

1. Download **${exe?.name || 'the EXE'}** from the table above.
2. Run the file. It is **portable**: nothing is installed, no admin rights are required, and you can keep it on a USB stick.
3. **F11** toggles full screen, **Esc** leaves full screen.

> Windows SmartScreen may show "Windows protected your PC" because the file is not code-signed (code signing certificates are paid). Click **More info → Run anyway**. The source of every build is this repository and the SHA-256 checksums are below.

## 🆕 What's new

${changelog()}

## 🔐 Checksums (SHA-256)

| File | SHA-256 |
|---|---|
${checksums || '| — | — |'}

## 🔗 Other ways to use the app

- **Live PWA (installable, auto-updating):** <https://yasinullah.github.io/prophet-birth/>
- **All releases:** <${RELEASES_URL}>
- **Source code & documentation:** <${REPO_URL}>

## ⚠️ Notes

- The APK is signed with a **stable release key**, so future versions install as normal updates over this one (no uninstall needed).
- Prayer times are calculated on the device (12 methods, Hanafi/Shafi Asr) — always confirm congregational times with your local mosque.
- Quran recitation streaming and map tiles are the only online extras; the bundled 340 studio clips, all text and all calculations work with no connection.

---

Created by **Yasin Ullah** — Bannu Software Solutions, Pakistan · WhatsApp 0336-1593533
`;

await writeFile(outPath, body, 'utf8');
console.log(`release notes written: ${outPath}`);
