# 🕌 Prophet Muhammad (صلی اللہ علیہ و سلم) Islamic Hub

**A complete, offline-first Islamic web application built around the life, character and remembrance of Prophet Muhammad ﷺ.**

Single-file app · 4 languages · 100% client-side · installable · works offline · Android APK + portable Windows EXE

<p>
  <a href="#11-installation-as-an-app-pwa-and-updates"><img alt="Installable PWA" src="https://img.shields.io/badge/PWA-installable-0F766E?style=flat-square"></a>
  <a href="https://github.com/yasinULLAH/prophet-birth/releases/latest/download/Prophet-Hub.apk"><img alt="Download the Android APK" src="https://img.shields.io/badge/download-Android%20APK-3DDC84?style=flat-square"></a>
  <a href="https://github.com/yasinULLAH/prophet-birth/releases/latest/download/Prophet-Hub-portable-x64.exe"><img alt="Download the Windows EXE" src="https://img.shields.io/badge/download-Windows%20EXE-0078D6?style=flat-square"></a>
  <a href="#10-offline-behaviour-and-network-use"><img alt="Offline first" src="https://img.shields.io/badge/offline-first-15803D?style=flat-square"></a>
  <img alt="Four languages" src="https://img.shields.io/badge/languages-4-B45309?style=flat-square">
  <img alt="No tracking" src="https://img.shields.io/badge/privacy-no%20tracking-0F172A?style=flat-square">
  <a href="LICENSE"><img alt="License: all rights reserved" src="https://img.shields.io/badge/license-all%20rights%20reserved-B91C1C?style=flat-square"></a>
</p>

**Live app:** <https://yasinullah.github.io/prophet-birth/>

**Created by:** Yasin Ullah — Bannu Software Solutions, Pakistan
**Contact:** WhatsApp 0336-1593533

---

## Download the app: APK and Windows EXE

Every push to this repository is built automatically by **GitHub Actions** and published as a new release. Nothing has to be compiled on your own computer, and both downloads are **100 % offline** — after the file is downloaded, no internet connection is ever needed.

| Platform | Direct download | Size | What you get |
|---|---|---|---|
| **Android 7.0+** | **[⬇ Prophet-Hub.apk](https://github.com/yasinULLAH/prophet-birth/releases/latest/download/Prophet-Hub.apk)** | ≈ 18 MB | Full-screen, immersive app. All 340 studio MP3s, all text and all calculations are inside the APK. |
| **Windows 10/11 (64-bit)** | **[⬇ Prophet-Hub-portable-x64.exe](https://github.com/yasinULLAH/prophet-birth/releases/latest/download/Prophet-Hub-portable-x64.exe)** | ≈ 85 MB | Portable single file — no installation, no admin rights, runs from a USB stick. Opens in full screen. |

- **All versions, release notes and SHA-256 checksums:** <https://github.com/yasinULLAH/prophet-birth/releases>
- **Installable website version (PWA, always up to date):** <https://yasinullah.github.io/prophet-birth/>

### Installing the Android APK

1. Tap **[Prophet-Hub.apk](https://github.com/yasinULLAH/prophet-birth/releases/latest/download/Prophet-Hub.apk)** on your phone and download it.
2. Open the downloaded file. Android may ask to allow installs from your browser or file manager — allow it **for this one file**.
3. Tap **Install**, then **Open**. The app opens full screen with the system bars hidden (swipe from an edge to peek at them).
4. Optional: allow **Location** when asked, for GPS prayer times and the Qibla compass. You can also pick from 70 built-in cities and never grant it.

> The APK is signed with a **stable release key**, so each new release installs as a normal update over the previous one — no uninstalling, and your saved data is kept.

### Running the Windows EXE

1. Download **[Prophet-Hub-portable-x64.exe](https://github.com/yasinULLAH/prophet-birth/releases/latest/download/Prophet-Hub-portable-x64.exe)**.
2. Double-click it. Nothing is installed and no admin rights are needed — copy it to a USB stick if you like.
3. **F11** toggles full screen and **Esc** leaves full screen.

> Windows SmartScreen may show *"Windows protected your PC"* because the file is not code-signed (certificates are a paid service). Choose **More info → Run anyway**. Every build is produced from this repository's source by the workflow in [`.github/workflows/build-release.yml`](.github/workflows/build-release.yml), and the SHA-256 of each file is listed in the release notes.

### How the builds are produced

| Step | Where | What happens |
|---|---|---|
| Version | GitHub Actions | `1.0.<workflow run number>` — increments automatically on every commit (`versionName`/`versionCode` in the APK, `version` in the EXE) |
| Web bundle | GitHub Actions | `scripts/build-dist.mjs` copies the app, bumps the service-worker cache and writes `version.json` |
| APK | GitHub Actions (Ubuntu + Android SDK 34 + Gradle 8.7) | The bundle is served by a native WebView with `WebViewAssetLoader`, immersive full screen, GPS, file restore and backup-to-Downloads support |
| EXE | GitHub Actions (Windows + Electron) | The bundle is packed into a single portable `.exe` that opens full screen |
| Release | GitHub Actions | A new tag `v1.0.<n>` with release notes, both downloads and checksums |

See [§13](#13-build-and-release-workflow) for the full workflow reference.

---

## Table of Contents

- [What's new in this update](#whats-new-in-this-update)
- [Download the app: APK and Windows EXE](#download-the-app-apk-and-windows-exe)

1. [Overview](#1-overview)
2. [Two editions in this repository](#2-two-editions-in-this-repository)
3. [Quick start](#3-quick-start)
4. [Navigation map](#4-navigation-map)
5. [Module-by-module reference](#5-module-by-module-reference)
   - [5.1 Home](#51-home)
   - [5.2 Seerah](#52-seerah)
   - [5.3 Prayer & Qibla](#53-prayer--qibla)
   - [5.4 Dhikr, Quran, Hadith & Duas](#54-dhikr-quran-hadith--duas)
   - [5.5 Names of Allah & of the Prophet ﷺ](#55-names-of-allah--of-the-prophet-)
   - [5.6 Settings & data management](#56-settings--data-management)
   - [5.7 Global behaviours](#57-global-behaviours)
   - [5.8 Audio engine & pronunciation](#58-audio-engine--pronunciation)
   - [5.9 Mobile UI, safe areas & app shell](#59-mobile-ui-safe-areas--app-shell)
   - [5.10 SEO, link previews & metadata](#510-seo-link-previews--metadata)
6. [Content inventory](#6-content-inventory)
7. [How the modules connect](#7-how-the-modules-connect)
8. [Settings reference](#8-settings-reference)
9. [Data, storage and privacy](#9-data-storage-and-privacy)
10. [Offline behaviour and network use](#10-offline-behaviour-and-network-use)
11. [Installation as an app (PWA) and updates](#11-installation-as-an-app-pwa-and-updates)
12. [Project structure](#12-project-structure)
13. [Build and release workflow](#13-build-and-release-workflow)
14. [Optional PHP / MySQL edition](#14-optional-php--mysql-edition)
15. [Browser and device support](#15-browser-and-device-support)
16. [Accuracy, limits and responsible use](#16-accuracy-limits-and-responsible-use)
17. [Troubleshooting](#17-troubleshooting)
18. [Developer FAQ](#18-developer-faq)
19. [Credits, licence and contact](#19-credits-licence-and-contact)
20. [اردو میں مکمل رہنمائی](#20-اردو-میں-مکمل-رہنمائی)

---

## What's new in this update

**Update of 11 December 2026** — the app has grown well beyond the first build. Everything below is already implemented and documented further in this README.

| Area | What changed |
|---|---|
| **Seerah** | Timeline expanded from 24 to **50 events** — Before Prophethood (13), Makkah (17), Madinah (20) — with prev/next navigation inside the event modal. |
| **Hadith** | Library expanded from 40 to **65 authentic hadiths** in **8 categories**, each with narrator, grade, explanatory note and studio audio. |
| **Adhkar** | Expanded from 20 to **58 unabridged Hisn al-Muslim adhkar** in **5 categories** — Morning (18), Evening (15), After Salah (10), Sleep (9), Waking & Daily (6) — with virtues and studio audio. |
| **Scholarly dates** | **15 birth/passing narrations** (Birth 7, Passing 4, Age & Milestones 4) plus **8 consensus statements**, selectable in Settings and viewable in a dedicated modal. |
| **Audio** | **340 bundled studio male Arabic MP3s** (~9.2 MB) now cover Names, Hadiths, Duas, Kalimas, Durood, Adhkar and Tasbih. All clips are **precached for offline use**. |
| **Audio engine** | New 4-tier fallback: studio MP3 → `cdn.islamic.network` → `everyayah.com` → device Arabic TTS. See [§5.8](#58-audio-engine--pronunciation). |
| **Tasbih** | “Count in Tasbih” from a Name/Dua/Durood now adds a **★ entry to the preset dropdown** so the selector and Arabic text always match; generated Arabic wording corrected. |
| **Mobile UX** | **Auto-hiding** top and bottom navigation, full **Android safe-area** handling with a fallback shield, keyboard-aware layout, haptics and a proper app-shell state. See [§5.9](#59-mobile-ui-safe-areas--app-shell). |
| **Family tree (full screen)** | The family-tree toolbar can now be **collapsed and expanded**; it starts **collapsed** in full screen so the tree fills the whole display, and a slim strip keeps the *expand* and *exit* buttons within reach. |
| **App shell / APK** | Install prompt is **hidden automatically** inside an installed PWA or Android WebView APK wrapper. |
| **SEO** | Full SEO head block, canonical URL, **Open Graph + Twitter cards**, **JSON-LD `WebApplication`** schema, `robots.txt`, `sitemap.xml` and a 1200×630 social image. See [§5.10](#510-seo-link-previews--metadata). |
| **Build** | Service worker now precaches all local audio; `version.json` bumped every build; docs updated to match. |
| **APK & EXE** | Every commit now builds a **standalone Android APK** (native WebView, immersive full screen, offline) and a **portable Windows EXE** (Electron, full screen, no installation) — see [Download the app](#download-the-app-apk-and-windows-exe). |
| **Offline dependencies** | Leaflet, d3, d3-flextree, d3-org-chart and the three web fonts are now **bundled locally** in `assets/vendor` and `assets/fonts` instead of being loaded from CDNs, so maps, the family tree and typography work with no network at all. |

---

## 1. Overview

**Prophet Muhammad ﷺ Islamic Hub** is a self-contained Islamic companion app. It brings together devotional, educational and practical tools in one place:

- exact elapsed-time counters for the birth and passing of the Prophet ﷺ with a complete **Scholarly Opinions & Historical Narrations** selector (7 birth narrations, 4 passing narrations, and key milestone comparisons — defaulting to the most famous *Jumhur* opinion of 12 Rabi' al-Awwal),
- a countdown to the next 12 Rabi' al-Awwal (Mawlid) and to the next anniversary of the passing (dynamically synchronized with the selected scholarly narration),
- a **50-event chronological Seerah timeline** across Pre-Prophethood, Makkan, and Madinan eras, family and Shamail reference, daily Sunnahs & miracles library, 30-question quiz and bibliography,
- daily prayer timings with 12 calculation methods, two Asr schools, 70 built-in cities, GPS, saved cities, a 30-day timetable, per-prayer minute offsets and fasting/sunnah times,
- a Qibla compass, distance to the Kaaba and a live map,
- a Hijri calendar, two-way Hijri/Gregorian converter, Hijri age calculator and 12 recurring Islamic dates,
- a Zakat & Fitrana calculator with gold/silver Nisab, multi-currency support and saved inputs,
- a digital Tasbih with presets, Tasbih-e-Fatimah mode, 7-day history, custom targets and personal dhikr, 6 Durood, 20 Quran verses with four reciters & dual-CDN failover, **65 authentic Hadiths** (with narrators & authenticity grades), 24 Masnoon Duas, **58 unabridged Hisn al-Muslim Adhkar** across 5 categories (Morning, Evening, After Salah, Sleep, Waking & Daily) with virtues & transliteration, and the Six Kalimas with Islamic basics,
- **340 bundled offline studio male Arabic MP3 recitations** (`ar-SA-HamedNeural`) covering every Adhkar, Dua, Durood, Kalima, Hadith, Tasbih preset, and all 99 + 99 Names (also published openly in [yasinULLAH/islamic-audio-library](https://github.com/yasinULLAH/islamic-audio-library)),
- 99 Names of Allah and 99 Names of the Prophet ﷺ with detail modals, studio Arabic audio, flashcards and a study mode,
- a daily Sunnah checklist, five-prayer tracker with 7-day strip and Qada counter, app-wide global search (Ctrl/Cmd+K), bookmarks across every content type, four languages, auto-hiding mobile navigation bars, themes, font scaling, backup/restore and full offline support.

The app is **not** a school system, a mosque management platform or a multi-user service. The root edition has **no login, no user roles and no server**: it is a personal/family devotional app that stores everything on the device it runs on. A separate optional PHP edition (see §14) adds accounts and an admin panel if a server deployment is required.

### Design principles

| Principle | How it is implemented |
|---|---|
| **Offline first** | Every verse, hadith, dua, name and event is embedded in `index.html`. Prayer times and Hijri dates are calculated on the device. A service worker caches the whole shell **and all 340 studio audio clips**. |
| **Privacy first** | No account, no analytics, no advertising, no tracking. Personal state stays in the browser. Only optional online lookups (city search, map tiles, Quran audio, fonts) leave the device. |
| **Low-friction** | One HTML file, no framework, no database, no installation required to start using it. |
| **Respectful presentation** | Four languages with proper RTL, Islamic visual theme (teal/gold), Arabic calligraphy fonts, no images of the Prophet ﷺ. |
| **Accessible** | Keyboard operation, visible focus rings, ARIA labels, text-scaling, high-contrast light/dark themes, printable layouts. |

---

## 2. Two editions in this repository

| | **Standalone PWA edition (primary)** | **PHP / MySQL edition (optional)** |
|---|---|---|
| Entry file | `index.html` (project root) | `php/index.php` |
| Requires | Any modern browser | PHP + MySQL + web server |
| Accounts | None — one personal profile per browser | Users and admins with login/registration |
| Storage | Browser local storage (`prophet_islamic_hub_data`) | MySQL database `islamic_hub` |
| Content control | Embedded in `index.html` (edit the data arrays) | Admin dashboard CRUD (add/edit/delete content) |
| Offline | Full offline after first load | No (server-based) |
| Installable | Yes (manifest + service worker) | Shares the same manifest when served from the project root |
| Intended for | Individuals, families, distribution as a free Islamic app | Organisations that want central content control and user accounts |

Everything documented in §3–§13 concerns the **primary edition**. The PHP edition is summarised in §14.

---

## 3. Quick start

### 3.1 Open it immediately

Double-click `index.html`, or drag it into a browser. The app runs fully — content, prayer times, Qibla, Tasbih, calendar, quiz, bookmarks — without a server.

> Some browser features (install prompt, offline caching, GPS, clipboard, system share) are restricted on `file://`. Use a local server for the complete experience.

### 3.2 Serve it locally (recommended)

From the project root:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080/`. The service worker registers on `localhost` (and on any HTTPS host) and the app becomes installable and offline-capable.

### 3.3 First-run checklist

1. Allow notifications? — Not used. The app never asks for notification permission.
2. Set your city: **نماز و قبلہ → اوقاتِ نماز → شہر تلاش کریں** or **میرا مقام** (GPS).
3. Choose the calculation method and Asr school that your community follows.
4. Open **ترتیبات** and set language, theme, font size, Hijri adjustment and clock format.
5. Tap **درود پڑھا (+1)** on Home once to confirm counting works.
6. Use **ترتیبات → بیک اپ ڈاؤن لوڈ** to keep a copy of your settings.

---

## 4. Navigation map

**Primary navigation** (desktop top bar and mobile bottom bar):

| Tab | Urdu label | Contents |
|---|---|---|
| **Home** | ہوم | Quick tools (Adhkar · Zakat · Kalimas · Sunnahs), live counters, next Mawlid, next prayer, "on this day", daily Sunnah checklist, daily Durood, Quran verse of the day, Hadith of the day |
| **Seerah** | سیرت | Timeline · Family & Shamail · Sunnahs & Miracles · Quiz · Sources |
| **Prayer** | نماز و قبلہ | Prayer times & tracker · Qibla · Hijri calendar & converter · Zakat calculator |
| **Dhikr** | اذکار و حدیث | Tasbih & Durood · Morning/Evening Adhkar · Quran verses · Hadith · Duas · Six Kalimas & basics · My personal dhikr |
| **Names** | اسمائے مبارکہ | 99 Names of Allah · 99 Names of the Prophet ﷺ |

**Global controls** (top bar): install button (when available), global search, language pill (UR/EN/AR/ID), theme toggle, bookmarks, settings.
**Modals:** global search, settings, Seerah event detail (with previous/next navigation), name detail, bookmarks, flashcards, monthly prayer timetable, add/edit personal dhikr, custom Tasbih target, confirmation.
**Mobile navigation:** five icon buttons with the same five tabs.
**Quick tools:** the Home page starts with four shortcuts — Adhkar progress, Zakat calculator, Six Kalimas, and Sunnahs & miracles.

---

## 5. Module-by-module reference

Each subsection describes **what is on screen, what each control does, what happens after the action, and where the result is stored**.

### 5.1 Home

The Home view is the daily dashboard.

#### a) Date banner
- **Hijri date** (Umm al-Qura based, with the user's ±2-day adjustment) and the **Gregorian date** with weekday, in the chosen language.
- A chip shows the **next upcoming Islamic date** from the 12 recurring events, with "today" or "N days left".
- **کیلنڈر و کنورٹر** button jumps to Prayer → Hijri calendar.

#### b) Birth countdown — "ولادتِ باسعادت کو گزرے ہوئے وقت"
- Live timer in **years, months, days, hours, minutes, seconds** since 12 Rabi' al-Awwal / 20 April 570 CE.
- Totals row: **total days**, **total months**, **lunar years** (days ÷ 354.367056).
- **Share** button sends a formatted summary through the system share sheet (or copies it).
- Date is editable in Settings (see 5.6).

#### c) Next Mawlid — "اگلی عید میلاد النبی ﷺ"
- Counts down to the **next 12 Rabi' al-Awwal**, showing months, days, hours, minutes and seconds.
- The target line shows the Hijri date and the corresponding Gregorian date.
- On 12 Rabi' al-Awwal itself, the countdown is replaced by a congratulation message.
- **Share** sends the remaining time and target date.

#### d) Passing (Wisaal) countdown — "وصالِ مبارک کو گزرے ہوئے وقت"
- Live elapsed time since 12 Rabi' al-Awwal 11 AH / 8 June 632 CE.
- Totals row: total days and total months.
- **"اگلی تاریخ"** button reveals a second panel: a countdown to the **next 12 Rabi' al-Awwal** labelled as the next Hijri anniversary of the passing, with a share button. The panel hides again on the next tap.

#### e) Next prayer card
- Shows the city name, the **next prayer name** and its **clock time**, plus a **live remaining-time chip** (`HH:MM:SS`) and a **سب دیکھیں** shortcut to the Prayer tab.
- The card updates every second.

#### f) "آج سیرت اور تاریخِ اسلام میں"
- Matches today's Hijri day and month against the Seerah timeline and the 12 recurring Islamic dates.
- If there is an exact match, that event is shown first.
- If not, it shows the nearest upcoming Islamic date, its Hijri date and the days remaining.

#### g) "آج کا درود شریف"
- The Ibrahimi Durood in Arabic, with a counter chip showing today's total dhikr count.
- **درود پڑھا (+1)** increments the Tasbih counter (resets to the Durood preset, clears any custom text).
- **مکمل تسبیح کھولیں** opens Dhikr → Tasbih.

#### h) "آج کی قرآنی آیت"
- One verse per day, chosen deterministically from the 16-verse library by day-of-year.
- Shows Arabic, transliteration, translation, title and reference.
- **▶ / ⏸** streams the recitation (Mishary Alafasy, 128 kbps) — requires internet.
- **★** bookmarks the verse; **Share** shares it; **منتخب قرآنی آیات** opens the full Quran library.

#### i) "آج کی حدیثِ مبارکہ"
- One hadith per day from the 24-hadith library, with Arabic, translation, explanatory note and source.
- **★** bookmarks it; **Share** shares it; **تمام احادیث پڑھیں** opens the Hadith library.

---

### 5.2 Seerah

Five sub-tabs.

#### a) Seerah timeline — 50 events
Events span the pre-prophetic era, the Makkan period and the Madinan period, from the Year of the Elephant and birth through the first revelation, Hijrah, major battles, Hudaybiyyah, the conquest of Makkah, the Farewell Pilgrimage and the passing.

For each event the app stores:
- title in four languages,
- Hijri and Gregorian date labels,
- location,
- description in four languages,
- a "lesson / message" where provided,
- source reference.

Controls:
- **Search** matches title, description, dates and location in any stored language.
- **Era filter pills**: All · Before Prophethood · Makkan period · Madinan period.
- Tapping a card opens the **event detail modal** with all fields, a bookmark toggle, a share button and **previous / next** buttons to step through the timeline without closing.
- Bookmarked events show a ★ on the card and in the timeline.

#### b) Family & Shamail — 4 reference panels
1. **Noble lineage & parents** (4 items)
2. **Children** (3 items)
3. **Mothers of the Believers** (2 items)
4. **Prophetic characteristics & daily Sunnahs** (4 items)

Each item is a label/value pair, translated into all four languages. This is a reference view only; nothing is editable or saved.

#### c) Sunnahs & Miracles — 10 + 6 entries
- Two filter pills: **Sunnahs** (10 everyday Prophetic practices) and **Miracles** (6 miracles of the Prophet ﷺ).
- Each card shows a title, the practice/miracle description in four languages, and its source reference.
- **Sunnahs** are grouped by daily life, social conduct and worship (waking, eating and drinking etiquette, sleeping, spreading Salam, visiting the sick, Miswak, Friday, Duha and the 12 Sunnah Rak'ahs, Monday/Thursday fasting).
- **Miracles** cover the splitting of the moon, the night journey, the spring of water, the weeping trunk, the food blessing and other established signs.
- This is a read-only reference section; nothing is stored or edited.

#### d) Seerah quiz — 30-question bank, two modes
- **Quick 10** mode draws 10 random questions; **Full 30** mode uses the complete bank of 30 questions (4 options each).
- Question, options and explanation appear in the chosen language (Urdu/English/Arabic/Indonesian). The order is shuffled on every start.
- Answering locks the options, highlights the correct answer, marks a wrong choice, and shows an explanation.
- Progress bar, running score and **best score** are displayed; the best score is saved between sessions.
- At the end: final score, percentage, best score, **restart**, and a **review of missed questions** with the correct answer and explanation.
- Reloading resets the current run but keeps the best score.

#### e) Sources & bibliography — 8 works
The Quran, Sahih al-Bukhari, Sahih Muslim, Ash-Shama'il al-Muhammadiyyah, Seerat Ibn Hisham, Ar-Raheeq Al-Makhtum, the four Sunan collections, and Hisn al-Muslim, each with a short description.

---

### 5.3 Prayer & Qibla

Four sub-tabs: **Prayer times**, **Qibla**, **Hijri calendar & converter**, **Zakat calculator**.

#### a) Prayer times

**Location panel**
- **City search box** with instant suggestions from 70 built-in cities (name, latitude, longitude). Selecting one also applies that city's recommended calculation method and Asr school.
- **تلاش** first tries the built-in list, then queries OpenStreetMap Nominatim (8-second timeout) for any other city. The button shows a "searching" state and re-enables afterwards. Requires internet.
- **میرا مقام** asks the browser for GPS permission, uses the coordinates, and reverse-geocodes a readable city name (internet; otherwise shows `GPS (lat, lng)`).
- **شہر محفوظ** stores the current location as a chip. Defaults are Makkah, Madinah and Lahore. Up to **12** saved cities; duplicates (same coordinates) are refused with a message.
- Saved-city chips switch location/method/school on tap; the **×** removes the chip.
- **Calculation method** selector (12 methods): Karachi, Muslim World League, Umm al-Qura, ISNA, Egyptian, Dubai, Kuwait, Qatar, Singapore, Tehran, Diyanet (Turkey), Moonsighting Committee.
- **Asr school** selector: Hanafi or Shafi/Standard.

**Today's timings**
- Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha, with the **current prayer** highlighted.
- **Fasting row:** Suhoor (ends at Fajr) and Iftar (Maghrib).
- **Sunnah row:** middle of the night and last third of the night (Tahajjud).
- **🔔 prayer alert toggle:** when enabled, if the app is open within ±5 seconds of a prayer time (excluding sunrise), it plays the soft alert tone (if Tasbih sound is on) and shows a "the time has come" toast once per prayer per day. This is an **in-app reminder only** — there are no background or push notifications.
- **ماہانہ جدول** opens a **30-day timetable** (from today) with Gregorian date, Hijri date and all six times; today's row is highlighted. **پرنٹ / PDF** opens a print-ready window with the table and city heading.
- **Share** shares today's times as text.
- **Per-prayer offsets:** Settings → *Prayer time minute adjustment* lets each of the five prayers be shifted by −30 to +30 minutes to match the local mosque. Offsets apply to the displayed times, the next-prayer card, countdown, monthly table and tracker calculations.
- **Live countdown**: "remaining to <next prayer>: HH:MM:SS", refreshed every second; after Isha it rolls over to tomorrow's Fajr.

**Salah tracker**
- Five toggle buttons (Fajr, Dhuhr, Asr, Maghrib, Isha) for today; each tap marks/unmarks the prayer.
- Progress bar and "completed today: n/5", plus a percentage and date line.
- **7-day strip:** the last seven days with each day's `n/5` count; tap any day to view or edit that date. Days with all five prayers are highlighted.
- **Streak badge**: consecutive days on which all five prayers were marked (today counts if complete; otherwise the streak is measured up to yesterday).
- Stored per date, so history accumulates.

**Qada tracker**
- A separate counter for missed prayers that still need to be made up: Fajr, Dhuhr, Asr, Maghrib, Isha and Witr.
- **+ / −** steppers per prayer, a running total badge, and immediate saving. The counter never goes below zero and is included in the backup file.

**Monthly timetable additions**
- **CSV** exports the 30-day table for spreadsheets; **Print / PDF** opens the print-ready table.

#### b) Qibla
- **Bearing** to the Kaaba in degrees and cardinal direction, from the current coordinates (computed with the Adhan library).
- **Distance** to the Kaaba in kilometres.
- A compass dial with the Kaaba badge. Without a sensor it shows the static bearing from true north.
- **لائیو کمپاس** requests device-orientation access (iOS asks for permission explicitly) and rotates the needle live. Status messages explain active / static / unsupported states.
- **Leaflet map** with a user marker, the Kaaba, and a direct line between them. Map tiles require internet; the bearing and distance still work offline.
- **مقام اپڈیٹ** re-runs GPS.

#### c) Hijri calendar & converter
- Month grid with Hijri day numbers and small Gregorian day/month labels; today is outlined; dates with a recurring Islamic event have a dot.
- Previous / next month and **آج** (jump to today).
- **Clicking a day** shows a detail box with the full Hijri and Gregorian date and any event on that date, and fills both converter forms with that date.
- Month event list below the grid.
- **Gregorian → Hijri**: pick a date, tap **تبدیل کریں**, get the weekday and full Hijri date.
- **Hijri → Gregorian**: year (1–2000), month, day (1–30), tap **ہجری سے عیسوی تاریخ معلوم کریں**; invalid input shows an error toast.
- **Upcoming Islamic dates**: the next six of the 12 recurring dates, with Hijri date, Gregorian date and days remaining.

The 12 recurring dates are: Islamic New Year, Ashura, Mawlid, Isra & Mi'raj, Mid-Sha'ban, start of Ramadan, Badr, Conquest of Makkah, Laylat al-Qadr, Eid al-Fitr, Day of Arafah, Eid al-Adha.

#### d) Hijri age calculator
- Enter a Gregorian date of birth and tap **حساب کریں** to see the corresponding Hijri birth date, the age in Hijri (lunar) years/months/days, the solar age, and the next Hijri birthday with the days remaining.
- Rejects empty or future dates with an error toast; the Hijri adjustment is applied.

#### e) Zakat & Fitrana calculator
- **Currency:** PKR, USD, SAR, AED, GBP, EUR, INR, IDR or BDT.
- **Nisab basis:** silver (612.36 g / 52.5 tola) or gold (87.48 g / 7.5 tola); the threshold is calculated from the per-gram gold/silver rates entered.
- **Assets:** cash and bank balance, gold grams, silver grams, investments/shares/savings, business stock and receivables, minus payable debts.
- The summary shows total assets, deductible debts, net wealth, the Nisab threshold, eligibility, and the Zakat due at **2.5%**. Everything recalculates as you type and is saved on the device.
- **Fitrana:** household members × per-person rate, with a running total.
- **Share** sends a formatted Zakat summary; **Reset** restores the default inputs.

> The calculator is an aid, not a fatwa. Nisab, haul (one lunar year) and which assets are zakatable should be confirmed with a qualified scholar.

---

### 5.4 Dhikr, Quran, Hadith & Duas

Seven sub-tabs: **Tasbih & Durood**, **Morning & Evening Adhkar**, **Quran verses**, **Hadith**, **Duas**, **Six Kalimas & basics**, **My personal dhikr**.

#### a) Digital Tasbih
- Large tappable ring with a circular progress stroke, current count and target (`/ 33`, `/ 100`, or `∞`).
- **8 presets**: Durood, SubhanAllah, Alhamdulillah, Allahu Akbar, Astaghfirullah, Tahlil, Tasbih & Hamd, Hawqala. Each preset carries its Arabic text, meaning and a default target. Personal dhikr appear in the same preset selector.
- **Target buttons**: 33, 99, 100, 313, ∞ (unlimited), plus a **ہدف** button for any custom target from 0 to 100,000 (0 = unlimited).
- **Tasbih-e-Fatimah mode (33×):** toggles the classic 33 SubhanAllah → 33 Alhamdulillah → 34 Allahu Akbar sequence, advancing automatically after each round.
- **−1** decrements the current count; **ری سیٹ** resets only the current round after confirmation (today's and lifetime totals are preserved).
- **Sound** toggle generates a soft click with the Web Audio API (no audio file); **vibration** toggle uses the device vibrator where supported.
- **Spacebar** counts a dhikr when the Tasbih sub-tab is open and focus is not in a form field.
- Reaching the target completes a **round**: count resets to 0, rounds increment, a success toast appears, and a distinctive tone/vibration plays.
- Statistics: **today's total**, **completed rounds**, **lifetime total**, and a **7-day bar chart** of daily dhikr. The "today" figure resets automatically at local midnight; rounds, lifetime and the 7-day history persist.

#### b) Morning, evening, after-Salah, sleep & waking Adhkar — 58 entries
- Five category pills: **Morning** (18), **Evening** (15), **After Salah** (10), **Before Sleep** (9) and **Waking & Daily** (6).
- Each card shows the Arabic text, transliteration, translation, virtue and source, plus a required repeat count (for example 3×, 7×, 33× or 34×), with a 🔊 studio MP3 on every card.
- Tap the counter button to advance; reaching the required repeat marks the card complete, plays the accent tone/vibration and shows a toast. Tapping a completed card resets that item.
- A progress bar and `completed / total` line show the current category; the Home quick-tool value shows overall Adhkar completion (`completed / 58`).
- **Reset** clears the current category's counts; **search** filters across all categories. Progress resets automatically at local midnight and is saved in the backup.

#### c) Durood collection — 6 authentic forms
Durood-e-Ibrahimi, the short Salawat, a concise daily Salawat, Salawat on the Unlettered Prophet, the Salawat for entering a mosque, and the Quranic command (33:56). Each entry shows Arabic, transliteration, translation, source, and three actions:
- **تسبیح میں پڑھیں** loads that Durood's Arabic text into the Tasbih and returns to the top.
- **کاپی** copies the text and source.
- **شیئر** shares it.

#### d) Quran verses — 20 selected verses
Categories: **شانِ رسالت ﷺ** (7), **حفاظت و سکون** (5), **مختصر سورتیں** (8: Al-Fatiha, Al-Asr, Al-Kawthar, Al-Ikhlas, Al-Falaq, An-Nas, Al-Qadr, An-Nasr).
- **Reciter selector:** Mishary Alafasy, Abdul Basit (Murattal), Mahmoud Al-Husary or Saad Al-Ghamdi. The choice is remembered.
- Search across Arabic, transliteration, translation, reference and titles.
- Each card: title, reference, Arabic, transliteration, translation, **▶/⏸ audio**, **★ bookmark**, **copy**, **share**.
- Audio streams from everyayah.com and needs internet; failure shows a clear toast. Verses with multiple ayahs play in sequence.

#### e) Hadith library — 65 hadith
Categories: Durood, Faith, Character, Worship, Mercy, Knowledge, Parents & Family, Repentance & Dua.
- Search across Arabic, narrators, grades, translations and sources.
- Each card: narrator & authenticity grade badges, Arabic, translation, explanatory note, source, **🔊 studio Arabic audio**, **★ bookmark**, **copy**, **share**.
- **بے ترتیب حدیث** shows one random hadith with a banner ("Showing a random Hadith") and a **تمام احادیث دکھائیں** button to return to the full filtered list.

#### f) Masnoon Duas — 24 duas
Categories: Daily, Morning & Evening, Travel & Home, Forgiveness, Health & Well-being.
- Search, bookmark, copy and share on every card; Arabic, transliteration, translation, source and a default Tasbih target are all shown.
- Duas can be loaded directly into the Tasbih with their target.

#### g) Six Kalimas & Islamic basics
Three filter pills:
1. **Six Kalimas** — Tayyibah, Shahadah, Tamjid, Tawhid, Istighfar and Radd-ul-Kufr, each with Arabic, transliteration, translation, **pronunciation (🔊)**, copy and share.
2. **Pillars & faith** — the Five Pillars of Islam and the Six Articles of Iman.
3. **Wudu & Salah basics** — the steps of Wudu and a table of Sunnah/Fard/Sunnah-after/Witr Rak'ahs for each daily prayer.

#### h) My personal dhikr
- **+ نیا ذکر / دعا** opens a form: title (required, ≤120 characters), Arabic text (required, ≤1200), translation/note (optional, ≤1000), Tasbih target (0–10,000; 0 means unlimited).
- Save creates a card; **ترمیم** edits it; **حذف** deletes after confirmation; **کاپی** copies it.
- **تسبیح میں پڑھیں** loads the personal dhikr into the Tasbih with its target and switches to the Tasbih sub-tab.
- Personal dhikr are stored on the device and are included in the backup file. There is no built-in list until you add one.

---

### 5.5 Names of Allah & of the Prophet ﷺ

Two sub-tabs.

#### a) Asma-ul-Husna — 99 names
Each card: number, Arabic, transliteration and meaning. Controls: **★ bookmark** and **copy**. Search matches Arabic, transliteration and meanings. **پسندیدہ** filters to bookmarked names only.
- Tapping a card opens the **name detail modal** with the Arabic, transliteration, meaning in all four languages, **🔊 pronunciation**, **count in Tasbih**, bookmark and copy.

#### b) Names & titles of the Prophet ﷺ — 99 names
Same layout, search, bookmark, copy, detail modal and favourites filter.

#### c) Flashcards (both lists)
- **فلیش کارڈ** opens a modal with one name at a time, its Arabic, transliteration, meaning in the current language and a second-language meaning.
- **پچھلا / اگلا** step through the list with wrap-around; **بے ترتیب** jumps to a random card; progress shows `n / total`.
- **حفظ موڈ (study mode):** hides the meaning; tap the card to reveal it.
- **🔊** pronounces the Arabic name; **← / →** arrow keys step through cards on desktop.

---

### 5.6 Settings & data management

Open the gear icon in the top bar.

| Setting | Options | Effect |
|---|---|---|
| **Language** | اردو (default), English, العربية, Bahasa Indonesia | Translates all interface strings and content; sets RTL for Urdu/Arabic; persists. The top-bar pill cycles through the four languages. |
| **Theme** | Light, Dark, System | Applies instantly; System follows the device's colour scheme at load/toggle; theme colour meta tag updates. |
| **Font size** | A− / A+ in 8% steps, default 100% | Scales the whole interface; clamped to 84%–132%; label shows the current percentage. |
| **Hijri adjustment** | −2 … +2 | Shifts the calculated Hijri date for local moon-sighting differences; affects banner, calendar, upcoming dates and Mawlid target. |
| **Clock format** | 12h / 24h | Changes all prayer and countdown clock displays. |
| **Prayer minute offsets** | −30 … +30 per prayer | Shifts Fajr, Dhuhr, Asr, Maghrib and Isha to match the local mosque; affects every prayer display and calculation. |
| **Custom dates** | Birth date, passing date (Gregorian) | Recalculates the Home counters; rejects empty/invalid dates and any birth date on or after the passing date. **ڈیفالٹ تاریخیں** restores 20 Apr 570 / 8 Jun 632. |
| **Backup** | Download backup (JSON) | Downloads the full personal state as a dated JSON file. |
| **Restore** | Choose a backup file | Validates that the file is a JSON object containing recognised keys, replaces the current state, reloads all views and shows a success/error toast. It **replaces**, it does not merge. |
| **Reset all data** | Confirmation dialog | Deletes the saved state and restores factory defaults (settings, Tasbih, bookmarks, custom dhikr, saved cities, salah log, Qada log, Adhkar progress, daily Sunnah checklist, Zakat inputs, quiz best score). |

---

### 5.7 Global behaviours

- **Global search:** the top-bar search icon (or **Ctrl/Cmd + K**) opens a single search across Seerah events, Quran verses, Hadith, Duas, Allah's names, the Prophet's names and the Six Kalimas. Results carry a type badge; selecting one opens the matching module and item.
- **Bookmarks:** six categories — Quran, Hadith, Dua, Seerah, Allah's names, Prophet's names. The top-bar bookmark button opens a combined list with type badges; the badge shows the total count; **⎘** copies an item and **✕** removes it. The "پسندیدہ" filter for names uses the same bookmark data.
- **Speech:** the name detail, flashcard and Kalima cards use the browser's speech synthesis (where available) to pronounce the Arabic text.
- **Share:** uses the Web Share API when available; otherwise the text is copied to the clipboard with a confirmation toast.
- **Copy:** clipboard API with a legacy fallback; every copy shows a toast.
- **Toasts:** short confirmations/errors in the bottom corner; success, error and neutral styles.
- **Modals:** close with the ✕ button, a backdrop tap, or the Escape key. Body scrolling is locked while a modal is open.
- **Print:** the print stylesheet hides the top bar, bottom navigation, modals, buttons, sub-tabs and search bars, and renders cards without page-breaking. The monthly prayer table has its own print window.
- **Persistence:** every change (settings, counts, bookmarks, log, quiz best score, saved cities, personal dhikr) is saved immediately to the browser.
- **Day rollover:** at local midnight the daily counters, "on this day" content, calendar and daily verse/hadith refresh automatically.
- **Last-known location:** defaults to Makkah until the user picks a city or grants GPS.

### 5.8 Audio engine & pronunciation

Every 🔊 button in the app goes through one resolver, `speakArabic()`, which tries the best available source in order:

1. **Bundled studio clip** — `assets/audio/ar/*.mp3`. This covers **340 recordings**: 99 Names of Allah, 99 Names of the Prophet ﷺ, 65 Hadiths (`h1`–`h65`), 24 Duas (`d3`–`d24`), 6 Kalimas (`k1`–`k6`), Durood, Adhkar (`az_*`, `subah_*`, `shaam_*`, named files) and Tasbih presets. These work **100% offline**.
2. **Quran ayah CDN** — `cdn.islamic.network` with the selected reciter (Ayah codes are mapped for the Quran module and any Adhkar that quote ayahs).
3. **Secondary ayah CDN** — `everyayah.com` with the same reciter, used if the primary source fails.
4. **Device Arabic TTS** — `speechSynthesis`, preferring a **male Arabic voice**, at 0.86 rate, splitting long passages into chunks with a keep-alive timer. If no Arabic voice is installed, the app shows an informative toast instead of failing silently.

Behavioural details:

- Only **one** recitation plays at a time. Tapping the same 🔊 again stops it; tapping a different item cancels the previous clip/TTS.
- Studio clips are short single-word or single-phrase recitations, so names and adhkar play instantly even in airplane mode.
- The service worker precaches every local clip, so offline audio is available right after the first successful load.
- Quran verses that contain several ayahs play them in sequence.
- The tasbih speaker reads injected names/duas/durood; the Reciter selector only affects Quran audio.

### 5.9 Mobile UI, safe areas & app shell

The interface is tuned for phones first:

- **Auto-hiding navigation** (`initAutoHideNavBars`): scrolling down slides the top bar and the bottom navigation away; scrolling up — or reaching the page top/bottom — brings them back. The check is throttled with `requestAnimationFrame` and is disabled while a modal is open or the keyboard is visible.
- **Keyboard-aware layout**: a `visualViewport` watcher adds `body.kbd-open`, which hides the bottom navigation and re-pads the page so form fields and buttons stay visible above the keyboard.
- **Safe-area insets**: `viewport-fit=cover` plus `env(safe-area-inset-top/right/bottom/left)` variables pad the top bar, content and bottom navigation for notches, status bars and gesture bars.
- **Android WebView fallback shield**: `applySafeAreaFallbacks()` probes the environment; when an edge-to-edge APK WebView reports no inset, it supplies a sensible top inset instead of letting content slip under the status bar.
- **App-shell detection**: `isAndroidWebView()` recognises `; wv`, `android-app://` referrers, `appassets.androidplatform.net`, `file:`/`capacitor:`/`app:` protocols and common native bridges. Combined with standalone-PWA detection and `navigator.getInstalledRelatedApps()`, the app sets `html.is-app-shell`, hides the install button and avoids duplicate “Install” prompts inside the APK.
- **Touch feedback**: icon buttons scale slightly on press; the Tasbih/vibration toggles use the device vibrator where available.

### 5.10 SEO, link previews & metadata

The app ships complete static metadata so it can be discovered and shared properly:

- **Head tags:** `title`, `description`, `keywords`, `author`, `robots`, `application-name`, Apple mobile-web-app tags, `color-scheme` and `theme-color`.
- **Canonical URL:** `https://yasinullah.github.io/prophet-birth/`.
- **Open Graph:** `og:type`, `og:site_name`, `og:url`, `og:title`, `og:description`, `og:image` (1200×630 `assets/images/og-image.png`), image dimensions/alt and four locale alternates (`en_US`, `ur_PK`, `ar_SA`, `id_ID`).
- **Twitter card:** `summary_large_image` with title, description and image.
- **JSON-LD:** a `WebApplication` object with `applicationCategory`, `operatingSystem`, `browserRequirements`, `inLanguage`, `isAccessibleForFree`, an `Offer` (price 0 USD), `featureList`, author and publisher.
- **Crawler files:** `robots.txt` (allow + sitemap reference) and `sitemap.xml` (single public URL, last-modified date).
- **No tracking:** none of this adds analytics, cookies or third-party scripts.

---

## 6. Content inventory

| Library | Items | Grouping |
|---|---|---|
| Seerah timeline events | **50** | Before Prophethood (13) / Makkah (17) / Madinah (20), plus search & prev/next modal navigation |
| Scholarly date opinions | **15** | Birth (7), Passing (4), Age & Key Milestones (4) — defaults to 12 Rabi' al-Awwal |
| Studio male Arabic MP3s | **340** | Offline MP3 recitations across Adhkar, Duas, Durood, Kalimas, Hadiths, Tasbih & all 198 Names |
| Family & Shamail panels | **4** (13 items) | Lineage, children, wives, characteristics |
| Sunnahs library | **10** | Daily life / social conduct / worship, with sources |
| Miracles library | **6** | With four-language descriptions and sources |
| Seerah quiz | **30** questions | Quick 10 and Full 30 modes; 4 options each |
| Sources & bibliography | **8** works | Reference list + scholarly date narrations overview |
| Quran verses | **20** | 3 categories, 4-language translations, 4 reciters, dual-CDN + offline short surah audio |
| Hadith | **65** | 8 categories, narrators & authenticity grades, Arabic + translations + note + studio audio |
| Masnoon Duas | **24** | 5 categories, studio Arabic audio on every card |
| Durood | **6** | With transliteration, translation, source & studio/Quran audio |
| Hisn al-Muslim Adhkar | **58** | Morning (18) · Evening (15) · After Salah (10) · Sleep (9) · Waking & Daily (6) with virtues & studio audio |
| Six Kalimas | **6** | With transliteration, translation, pronunciation |
| Islamic basics | **5 pillars + 6 Iman + Wudu + Rak'ah table** | Reference content |
| Tasbih presets | **8** (+ personal dhikr) | Each with default target; Fatimah mode |
| Names of Allah | **99** | With transliteration and 4-language meanings |
| Names of the Prophet ﷺ | **99** | With transliteration and 4-language meanings |
| Built-in cities | **70** | With coordinates, method and school |
| Recurring Islamic dates | **12** | Hijri month/day based |
| UI strings | **324** | Translated into 4 languages |
| Daily Sunnah checklist | **6 habits** | Daily toggle list on Home |
| Qada categories | **6** | Fajr, Dhuhr, Asr, Maghrib, Isha, Witr |
| Zakat currencies | **9** | PKR, USD, SAR, AED, GBP, EUR, INR, IDR, BDT |
| Default saved cities | **3** | Makkah, Madinah, Lahore |
| Saved-city capacity | **12** | User-managed |
| Personal dhikr capacity | **100** stored entries | User-created |
| Bookmark categories | **6** | Quran, Hadith, Dua, Seerah, Allah names, Prophet names |

---

## 7. How the modules connect

- **Settings → everything.** Language re-renders every view. Hijri adjustment shifts the banner, calendar, upcoming dates and Mawlid/death-anniversary countdowns. Clock format changes every time display. Theme and font scale apply globally. Custom birth/passing dates drive both Home counters. Per-prayer minute offsets shift the times used by the Home next-prayer card, countdown, monthly table and Adhan alert.
- **Zakat inputs → backup and reset.** Zakat and Fitrana inputs are saved immediately and travel with the backup; "Reset all data" restores their defaults.
- **Adhkar → Home quick tool.** Completing Adhkar updates the Home quick-tool progress (`completed / 58`).
- **Daily Sunnahs → Home card.** The six-item checklist resets at local midnight and its badge/progress bar update on every tap.
- **Global search → every module.** Search results jump straight into the Seerah event modal, Quran list, Hadith card, Dua card, name detail modal or Kalimas section.
- **Prayer location → Prayer times, Qibla, monthly timetable, Home next-prayer card.** Changing city, method or school updates all of them at once. A saved city chip restores its own method/school.
- **Tasbih ← Home Durood, Durood collection, personal dhikr.** The Home "+1" uses the Durood preset; "تسبیح میں پڑھیں" injects the chosen Arabic text and target into the Tasbih, which then counts it.
- **Bookmarks ↔ content and the bookmark modal.** Starring anywhere updates the badge and the combined list instantly; removing from the modal un-stars the source card.
- **Calendar ↔ converter ↔ Islamic dates.** Clicking a calendar day fills both converter inputs and shows the day's event; the upcoming-dates list is generated from the same 12-event table used to dot the calendar.
- **Seerah ↔ Home.** The Home "on this day" panel reads the same timeline and recurring-date data.
- **Backup/restore ↔ all personal state.** One file carries settings, counters, bookmarks, saved cities, personal dhikr, salah history and quiz best score.

---

## 8. Settings reference

| Key (stored) | Default | Range / values | Where used |
|---|---|---|---|
| `language` | `ur` | `ur`, `en`, `ar`, `id` | All UI and content |
| `theme` | `light` | `light`, `dark`, `system` | Whole app |
| `fontScale` | `1` | 0.84–1.32 (8% steps) | Root font size |
| `hijriAdj` | `0` | −2…+2 | Hijri calculations |
| `use24h` | `false` | true/false | Clock displays |
| `birthISO` | 570-04-20 | Valid date, before death | Home counter |
| `deathISO` | 632-06-08 | Valid date, after birth | Home counter |
| `cityName`, `lat`, `lng` | Makkah | Valid coordinates | Prayer, Qibla |
| `prayerMethod` | `UmmAlQura` | 12 method IDs | Prayer times |
| `madhab` | `Shafi` | `Hanafi`, `Shafi` | Asr time |
| `prayerAlert` | `false` | true/false | In-app prayer reminder |
| `prayerOffsets` | all `0` | −30 … +30 per prayer | Minute adjustment for displayed times |
| `quranReciter` | `Alafasy_128kbps` | 4 reciter IDs | Quran audio source |
| `savedCities` | Makkah, Madinah, Lahore | Max 12 | Quick location switch |
| `customDhikr` | `[]` | Max 100 entries | Personal dhikr list |
| `tasbih` | Durood, 100 target | Preset/count/target/totals/sound/vibration/custom text/Fatimah mode | Tasbih and Home |
| `tasbihHistory` | `{}` | Map of date → daily count | 7-day dhikr chart |
| `salahLog` | `{}` | Map of date → prayer keys | Tracker, 7-day strip and streak |
| `qadaLog` | `{}` | Counts for 6 Qada prayers | Qada tracker |
| `adhkarProgress` | `{date, counts}` | Per-Adhkar repeat progress | Adhkar module and Home quick tool |
| `dailySunnahs` | `{date, done}` | 6 habit keys | Home daily Sunnah checklist |
| `zakatData` | Defaults | Currency, Nisab, rates, assets, debts, Fitrana | Zakat calculator |
| `bookmarks` | Empty arrays | Six arrays | Bookmarks and favourites |
| `quizHighScore` | `0` | 0–30 | Quiz header/result |

---

## 9. Data, storage and privacy

- **Storage:** all personal data lives in the browser's local storage under the key **`prophet_islamic_hub_data`**. It is per browser and per device. There is no server copy and no cloud sync.
- **Included in the backup file:** birth/passing dates, theme, font scale, language, Hijri adjustment, clock format, city and coordinates, calculation method, school, prayer-alert flag, prayer minute offsets, Quran reciter, saved cities, personal dhikr, Tasbih state (including Fatimah mode), Tasbih 7-day history, salah log, Qada log, Adhkar progress, daily Sunnah checklist, Zakat/Fitrana inputs, all six bookmark lists, quiz best score, and an `exportedAt` timestamp. Legacy keys (`prophetMuhammadBirthDateGregorian`, `prophetMuhammadDeathDateGregorian`, `tasbihCount`, `prayerCalculationMethod`, `userLatitude`, `userLongitude`) are exported and accepted for compatibility with older data files.
- **Import rules:** the file must be a JSON object (not an array) and must contain at least one recognised key. Values are sanitised: coordinates are range-checked, languages/themes/schools/reciters are whitelisted, prayer offsets are clamped to ±30, date-keyed logs are validated, arrays are capped (15 saved cities on import, 12 when saving; 100 personal dhikr), and invalid values fall back to defaults.
- **What never leaves the device:** your bookmarks, counts, prayer log, custom dhikr, saved cities, settings and quiz score. There is no analytics, no telemetry, no advertising SDK.
- **Optional outbound requests:** OpenStreetMap Nominatim for online city search and reverse geocoding, OpenStreetMap tile servers for the map, everyayah.com for Quran audio, and Google Fonts for typography. These reveal the request (including IP) to those providers, as any website request does.
- **Clearing browser data** (or resetting all data in Settings) removes personal state permanently unless a backup file exists. The service-worker cache is separate; clearing site data usually clears it too.

---

## 10. Offline behaviour and network use

| Feature | Offline? | Notes |
|---|---|---|
| All content (Seerah, Sunnahs & miracles, Quran text, Hadith, Duas, Durood, Adhkar, Kalimas, Names, Zakat tables) | ✅ | Embedded in the HTML |
| Prayer times, Sunnah times, fasting times, monthly table | ✅ | Calculated on-device by the bundled Adhan library |
| Qibla bearing and distance | ✅ | Computed from coordinates |
| Hijri date, calendar, converter, upcoming dates | ✅ | Umm al-Qura where supported, tabular fallback |
| Tasbih, personal dhikr, bookmarks, salah/Qada tracker, Adhkar, daily Sunnahs, Zakat inputs, quiz, backup | ✅ | Local only |
| App shell after first load | ✅ | Service-worker precache |
| Online city search / reverse geocoding | ❌ | Nominatim needs internet |
| Map tiles | ❌ | Leaflet needs internet; compass still works |
| Quran recitation audio | ✅ / 🌐 | Offline studio MP3s for short Surahs; dual-CDN (`cdn.islamic.network` + `everyayah.com`) for full list |
| Arabic audio recitations (340 MP3s) | ✅ | Bundled studio male Saudi Arabic MP3s (`assets/audio/ar/`) work fully offline |
| Studio audio after the first successful load | ✅ | The service worker precaches all 340 clips (~9.2 MB) so they play without any network |
| Device Arabic TTS fallback | ✅ | Works offline when an Arabic voice is installed; otherwise an explanatory toast appears |
| Link previews / SEO metadata | ✅ | Static OG, Twitter and JSON-LD tags in `index.html` |
| Google Fonts | ❌ (falls back) | System/Arabic fallback fonts are used |
| Update check | ❌ | Periodic when online |

The bundled file `assets/js/adhan.umd.min.js` is the Adhan prayer-time library and is precached, so prayer calculations never depend on the network.

> **First-load size:** the app shell is small (~900 KB including the single HTML file), but the service worker also downloads all 340 studio MP3s (~9.2 MB) so audio works offline. On a slow connection the first install or update may take a little while; afterwards everything is instant and local.

---

## 11. Installation as an app (PWA) and updates

### Native builds (recommended for phones and Windows)

| Platform | File | Highlights |
|---|---|---|
| Android 7.0+ | [`Prophet-Hub.apk`](https://github.com/yasinULLAH/prophet-birth/releases/latest/download/Prophet-Hub.apk) | Immersive full screen, offline bundle inside the APK, GPS + Qibla, backup/restore, stable signing key so updates install over the old version |
| Windows 10/11 x64 | [`Prophet-Hub-portable-x64.exe`](https://github.com/yasinULLAH/prophet-birth/releases/latest/download/Prophet-Hub-portable-x64.exe) | Portable single file, opens full screen (F11 / Esc), no installation or admin rights |

Both are produced automatically by GitHub Actions on every commit — see [§13](#13-build-and-release-workflow). Install steps are in [Download the app](#download-the-app-apk-and-windows-exe).

### Install as a PWA
Serve the app over **HTTPS or localhost**, open it, then:
- **Android / Chrome / Edge:** menu → *Install app* / *Add to Home screen*.
- **iPhone / iPad (Safari):** Share → *Add to Home Screen*.
- **Desktop Chrome/Edge:** install icon in the address bar.

Installed mode opens standalone (no browser chrome) with the app icon, splash colours and portrait orientation.

### Offline
On first successful load the service worker precaches the app shell (`index.html`, icons, logos, scripts, data JSON, manifest, offline page) **and all 340 studio audio clips** (~9.2 MB). Unvisited content is still available because everything is inside `index.html`. If a navigation fails offline, the cached page or `offline.html` is shown with a Retry button.

### Inside a native Android APK / WebView
If the same page is wrapped in a native Android shell (Capacitor, Cordova, a custom WebView or the bundled APK), the app detects the shell and:

- hides the browser **Install** button (it would be redundant),
- applies the **safe-area** padding needed on edge-to-edge devices,
- keeps the auto-hiding navigation and keyboard handling active.

The bundled APK (`android/`) serves the page through `WebViewAssetLoader` on `https://appassets.androidplatform.net`, so local storage, geolocation and `fetch` behave exactly as on the live site. The service worker is intentionally **not** registered inside native shells — the files are already inside the binary and a stale cache could keep serving an old version after an update.

### Updates
The service worker uses a versioned cache (`pwa-cache-<version>`). When a new build is published:
1. The browser checks for an updated worker (on load, on visibility, and every 30 minutes).
2. The new worker activates, claims clients and deletes old caches.
3. The page reloads at most once per 30 seconds (loop-protected); the first install never reloads.

To publish web changes, rebuild and upload all generated files — see §13. For the APK/EXE, just commit: the workflow publishes a new release automatically.

---

## 12. Project structure

```
.
├── index.html                      # The entire primary app: UI, styles, content, logic
├── manifest.json                   # PWA name, icons, colours, start URL, display mode
├── sw.js                           # Auto-generated service worker (precache + offline fallback)
├── offline.html                    # Branded offline page with Retry
├── version.json                    # Build version number and build timestamp
├── robots.txt                      # Crawler rules and sitemap location
├── sitemap.xml                     # Public app URL for search engines
├── LICENSE                         # Proprietary licence (all rights reserved)
├── .github/workflows/
│   └── build-release.yml           # CI: builds the APK + EXE and publishes a release on every push
├── assets/
│   ├── icons/                      # favicon, apple-touch, 72–512 px, maskable 192/512
│   ├── images/                     # logo.jpg, logo2.jpg, og-image.png
│   ├── audio/ar/                   # 340 bundled studio Arabic clips (names, hadiths, duas, kalimas, durood, adhkar, tasbih)
│   ├── fonts/                      # Amiri, Noto Naskh Arabic and Inter (woff2) + fonts.css — bundled, no CDN
│   ├── vendor/                     # Leaflet (map) and d3 / d3-flextree / d3-org-chart (family tree)
│   └── js/
│       ├── adhan.umd.min.js        # Prayer-time calculation library (offline)
│       ├── pwa-register.js         # Safe service-worker registration/update logic
│       └── app.js                  # Legacy standalone Qibla/Google-Maps demo script
├── android/                        # Native Android wrapper (full-screen WebView) -> APK
│   ├── settings.gradle
│   ├── build.gradle
│   └── app/src/main/
│       ├── AndroidManifest.xml
│       ├── java/com/yasinullah/prophethub/MainActivity.java
│       └── assets/www/             # Generated: copy of dist/www (git-ignored)
├── electron/                       # Windows desktop wrapper (Electron) -> portable EXE
│   ├── main.js                     # Custom prophet:// protocol, full screen, F11/Esc
│   ├── package.json
│   └── www/                        # Generated: copy of dist/www (git-ignored)
├── scripts/
│   ├── build-dist.mjs              # Builds dist/www (version, service worker, precache list)
│   ├── prepare-android.mjs         # Copies the bundle + icons into the Android project
│   ├── prepare-electron.mjs        # Copies the bundle + icon into the Electron project
│   ├── vendor-assets.mjs           # Re-downloads the bundled libraries/fonts
│   ├── release-notes.mjs           # Generates the GitHub Release description
│   └── *.py                        # Legacy builder variants (HTML-only and PHP)
├── data/
│   └── prophet_islamic_hub_data.json  # Reference copy of earlier saved preferences (precached; not read by the app)
├── php/                            # Optional server edition
│   ├── index.php                   # PHP app: auth, dashboards, admin CRUD, backup/restore
│   ├── hadith.php                  # Hadith browser + JSON endpoint
│   ├── quran.php                   # Quran browser + JSON endpoint
│   ├── db.sql                      # Schema + seed data for MySQL
│   └── sessions/                   # PHP session files (server-side)
├── build pwa ... html only.pyw     # Current PWA builder (double-click)
├── dist/                           # Generated build output (git-ignored)
└── docs/                           # Original PDF/DOCX notes
```

`assets/js/app.js` is not part of the primary app (index.html does its own Qibla work with Leaflet and Adhan). It is retained as a legacy reference and is not loaded by `index.html`.

---

## 13. Build and release workflow

### 13.1 Automatic builds (APK + EXE) on every commit

The GitHub Actions workflow [`.github/workflows/build-release.yml`](.github/workflows/build-release.yml) runs on **every push to `main`** (and can be started manually from the *Actions* tab). It needs no setup on your computer and uses no space there.

| Job | Runner | Result |
|---|---|---|
| `version` | ubuntu-latest | `1.0.<run number>` — the version auto-increments on every commit |
| `web` | ubuntu-latest | `dist/www` — a self-contained copy of the app, with `version.json` written and the service-worker cache/precache list regenerated |
| `apk` | ubuntu-latest | `Prophet-Hub.apk` — Gradle 8.7 + AGP 8.5.2 + SDK 34, signed with the release key from the repository secrets |
| `exe` | windows-latest | `Prophet-Hub-portable-x64.exe` — Electron 33 + electron-builder (portable, x64) |
| `release` | ubuntu-latest | Tag `v1.0.<n>`, release notes, both files, SHA-256 checksums |

Required repository secrets for APK signing (already configured for this repository):

| Secret | Purpose |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | Base64 of the `release.jks` keystore |
| `ANDROID_KEYSTORE_PASSWORD` | Keystore password |
| `ANDROID_KEY_ALIAS` | Key alias (`prophethub`) |
| `ANDROID_KEY_PASSWORD` | Key password |

> Keep a backup of the keystore. Losing it means future APKs cannot be installed as updates over existing installs. Local copies live in the git-ignored `android/keystore/` folder when you generate one.

### 13.2 Building locally (optional)

```bash
node scripts/build-dist.mjs --version=1.0.0 --build=1     # -> dist/www
node scripts/prepare-android.mjs                          # -> android/app/src/main/assets/www
node scripts/prepare-electron.mjs                         # -> electron/www + icon

cd android && gradle assembleRelease -PappVersionName=1.0.0 -PappVersionCode=1
# APK: android/app/build/outputs/apk/release/app-release.apk

cd electron && npm install && npm run dist                # EXE in dist/electron/
```

Requirements: Node 20+, JDK 17, Android SDK 34 (for the APK), and nothing else for the EXE.

### 13.3 Regenerating the PWA files (service worker, icons, version)

The PWA files are generated. After editing `index.html` or content:

1. Make sure a logo exists (the builder searches `assets/images/logo.png|jpg|jpeg`, `assets/icons/icon-512.png`, or a root logo).
2. Double-click **`build pwa make html app offline and installable yasin best working re-run this for updates best for html only.pyw`** (or run it with Python).
3. The builder:
   - regenerates favicon and all PWA icons (72, 96, 128, 144, 152, 192, 384, 512, maskable 192/512),
   - discovers and hashes local files for precaching — **including all 340 audio clips**,
   - rewrites `manifest.json` (keeping the existing name, using the page title as fallback),
   - regenerates `sw.js` with a new cache version,
   - writes `version.json`,
   - injects/updates the manifest, icon and service-worker tags in the HTML pages.
4. Upload the changed files (`index.html`, `sw.js`, `manifest.json`, `version.json`, icons, `offline.html`) to the host.
5. Users receive the update through the service-worker lifecycle described in §11.

The `scripts/build-dist.mjs` used by CI performs the version + service-worker parts of step 3 automatically for the APK/EXE bundles.

The builder refuses to run in a server root that contains many unrelated projects unless forced; this protects other folders.

The two `scripts/*.py` files are earlier variants: the HTML-only one expects `logo.jpg` next to itself, and the PHP one targets a PHP folder. Use the `.pyw` at the project root for this app.

Requirements for the builder: Python 3 with Pillow and BeautifulSoup (`pip install pillow beautifulsoup4`).

---

## 14. Optional PHP / MySQL edition

The `php/` folder is a separate, server-backed edition of the same idea.

- **Setup:** create a MySQL database named `islamic_hub`, import `php/db.sql` (or let `php/index.php` create tables and seed sample data on first run), and set the credentials at the top of `php/index.php`, `php/hadith.php` and `php/quran.php` (defaults are `localhost` / `root` / `root`). Serve the `php/` folder with PHP.
- **Accounts:** registration and login for normal users; a separate `admins` table. Sessions are stored in `php/sessions/`. Passwords are hashed with PHP's `password_hash`.
- **User dashboard:** favourites, personal daily zikr with a target, saved prayer locations.
- **Admin dashboard:** choose a content table (hadiths, Quran verses, duas, quiz questions, Seerah events, Asma-ul-Husna, Prophet names, Islamic calendar events, users, admins, etc.), then add, edit and delete records through generated forms.
- **Content pages:** `hadith.php` and `quran.php` provide searchable lists with source/surah filters, copy buttons and (for Quran) audio.
- **Backup/restore:** admin-only SQL backup download and restore from an uploaded `.sql` file (the UI warns that restore overwrites the database).
- **Tables:** `admins`, `users`, `user_prayer_locations`, `user_daily_zikr`, `user_favorites`, `quran_recitations`, `hadiths`, `quran_verses`, `daily_duas`, `quiz_questions`, `seerah_events`, `asma_ul_husna`, `prophet_names`, `islamic_calendar_events`.
- **Differences from the primary edition:** no offline mode, no 4-language content model, and the UI is the older Bootstrap-based design. The two editions share branding and content themes but not data.

> The default credentials and database password in the PHP files are development defaults. Change them before exposing the PHP edition to the internet.

---

## 15. Browser and device support

- **Recommended:** current Chrome, Edge, Firefox and Safari (desktop and mobile).
- **Android native build (APK):** Android **7.0 (API 24)** or newer, phone or tablet. It is a native WebView shell, so it works even where Chrome is outdated; arm64 and x86_64 devices are supported.
- **Windows native build (EXE):** Windows **10 or 11, 64-bit**. Portable — no installation, no .NET/Java/WebView2 download needed (the Chromium runtime is inside the file).
- **Installable PWA:** Chromium browsers on desktop/Android, Safari on iOS/iPadOS 16.4+.
- **Required browser APIs:** local storage, `Intl` with Islamic calendar (fallback arithmetic exists), CSS custom properties, service workers for offline, Web Audio for Tasbih clicks, geolocation and device orientation (optional, permission-based), Web Share (optional), `env(safe-area-inset-*)` where available.
- **Android:** Chrome/Edge/Samsung Internet install as a PWA; the same page also runs inside a native **APK/WebView** wrapper, where the install button hides itself and safe-area padding is applied for notched, edge-to-edge screens.
- **iOS notes:** live compass needs an explicit permission tap; installation is via Safari's Share menu; background vibration is not available.
- **Older browsers:** the app still opens, but offline caching, installation, share sheet and compass may not work.

---

## 16. Accuracy, limits and responsible use

- **Prayer times are calculated, not observed.** They depend on the chosen method, Asr school, coordinates and the device clock. Always confirm with your local mosque or trusted calendar for congregational times, especially in high latitudes.
- **Hijri dates are arithmetic/Umm al-Qura approximations.** Local moon sighting can differ by a day; use the ±2 adjustment. The app is not an official moon-sighting authority.
- **Content is a curated selection, not an encyclopaedia.** 65 authentic hadiths, 24 duas, 20 verses, 58 unabridged adhkar, 50 Seerah events, 10 Sunnahs, 6 miracles, 15 scholarly date narrations, and a 30-question quiz bank are included. References are shown so readers can verify in the original sources.
- **Translations and meanings** are presented for understanding; for rulings and worship details, consult qualified scholars.
- **The quiz is educational**, not an assessment or certification.
- **No push notifications.** The prayer alert works only while the app is open; closing the browser stops it.
- **Quran audio** is streamed from a third-party CDN and is unavailable offline unless the browser has cached it. The **340 bundled studio clips** (names, hadiths, duas, kalimas, durood, adhkar, tasbih) are separate and always work offline after the first load.
- **First install is heavier.** The service worker precaches all studio audio (~9.2 MB) for offline use; a slow connection will take longer on the very first load or after a version change.
- **Pronunciation is a best-effort chain.** Studio clips are preferred; text without a clip falls back to the device's Arabic voice, which may be missing, female or low quality depending on the OS.
- **Not a multi-user system.** Anyone with access to the same browser profile sees the same data. Use separate browser profiles/devices for separate people, and do not treat the app as private if the device is shared.
- **Licence:** the repository is proprietary — see `LICENSE`. All rights are reserved; contact the author before redistributing, rebranding or selling the app.

---

## 17. Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Prayer times look wrong | Wrong city, method or Asr school; device clock/time zone | Re-select the city, check method/school, confirm device time zone |
| GPS gives no location | Permission denied or insecure context | Allow location; use HTTPS/localhost; or pick a city manually |
| Live compass does not move | No sensor, permission not granted, or desktop device | Tap **لائیو کمپاس** and allow motion access; otherwise use the static bearing |
| Map is blank | Offline or tile server blocked | Connect to the internet; bearing and distance still work |
| Quran audio does not play | Offline or CDN blocked | Connect to the internet and try again |
| City search finds nothing | No internet, timeout, or unusual spelling | Pick from the 70 built-in cities or try a simpler name |
| Install option missing | Opened from `file://` or unsupported browser | Serve over HTTPS/localhost and use a Chromium browser or Safari |
| Changes disappeared | Browser data cleared, private mode, or different browser/device | Restore from your backup file; avoid private windows |
| Restore fails | Not a valid backup JSON | Use the file produced by **بیک اپ ڈاؤن لوڈ**; do not edit it |
| Update not visible | Service worker still serving the old cache | Reload, close all tabs and reopen; wait up to 30 minutes or clear site data |
| Font size stops changing | Reached the 84%–132% limit | Use **ڈیفالٹ** and adjust again |
| Today's dhikr count reset | Local midnight rollover (by design) | Lifetime and rounds are preserved; this is expected |
| Prayer alert did not fire | App was closed, sound off, or the exact second was missed | Keep the app open; enable Tasbih sound; use the countdown as the primary cue |
| Prayer times off by a few minutes | Local mosque uses a slightly different convention | Settings → Prayer minute offsets, adjust that prayer by ± minutes |
| Zakat shows zero | Net wealth is below Nisab, or rates are empty/zero | Enter current gold/silver rates and all assets; check the Nisab badge |
| No pronunciation audio | Device has no Arabic speech voice installed | Install an Arabic voice in the OS settings, or use the written transliteration |
| Adhkar counter reset | Local midnight rollover (by design) | This is expected; each new day starts fresh |
| Navigation bars disappeared | Auto-hide is working: you scrolled down | Scroll up, or tap near the top/bottom edge, to bring them back |
| Install button missing in an APK/WebView build | The app detected an installed shell and hid the redundant button | Expected behaviour; install the APK itself instead |
| First load feels slow | The service worker is precaching all 340 studio MP3s (~9.2 MB) | Wait for the first install/update to finish; later launches are instant |
| Tasbih dropdown shows a “★” item | A name, dua or durood was loaded via “تسبیح میں پڑھیں” | Expected; it keeps the selector in sync with the Arabic text |
| Studio audio plays but Quran does not | Quran recitation streams from a CDN | Connect to the internet, or choose a short Surah that has a bundled clip |
| APK will not install ("App not installed") | An older build signed with a different key is already installed, or the file was truncated | Uninstall the previous copy once, then install the new APK; re-download if the file size looks wrong |
| APK opens without the status bar / navigation bar | Immersive full-screen mode (by design) | Swipe from the top or bottom edge to peek at the system bars |
| EXE shows "Windows protected your PC" | The build is not code-signed (certificates are paid) | **More info → Run anyway**; compare the SHA-256 with the release notes |
| EXE does not open / nothing happens | Antivirus quarantined it, or Windows is 32-bit/older than 10 | Restore it from quarantine, or use the live PWA in a browser instead |
| Backup or CSV file not found after clicking download | Android WebView cannot download `blob:` files directly | The APK handles this: the file is written to the **Downloads** folder and a toast shows the path |
| App looks different from the live website | The APK/EXE are built from the commit you downloaded | Grab the newest release — every commit publishes a new version |

---

## 18. Developer FAQ

**Q: Where is the app's data?**
A: All content is in `index.html` (the `SEERAH_EVENTS`, `SUNNAHS_LIST`, `MIRACLES_LIST`, `HADITHS`, `DUAS`, `DUROOD_LIST`, `TASBIH_PRESETS`, `ADHKAR_LIST`, `KALIMAS_LIST`, `ISLAM_BASICS`, `DAILY_SUNNAH_HABITS`, `ASMA_UL_HUSNA`, `PROPHET_NAMES`, `QURAN_VERSES`, `QUIZ_QUESTIONS`, `SOURCES_LIST`, `BUILTIN_CITIES`, `ISLAMIC_YEAR_EVENTS` arrays and the `I18N` object). Personal state is in local storage.

**Q: How do I add a hadith, dua, verse, name or event?**
A: Add an object to the matching array following the existing shape, include `id`, category, Arabic, translations and source, then rebuild the PWA files. IDs must be unique.

**Q: How do I add a language?**
A: Add a new language block to `I18N`, add the code to `LANG_ORDER`, and add that language's fields to every content item (the code falls back to English/Urdu where a field is missing). RTL is enabled automatically for `ur` and `ar` — extend that check for other RTL languages.

**Q: How is the daily verse/hadith chosen?**
A: By day-of-year modulo the library length, so the same day shows the same item and it rotates through the collection predictably.

**Q: Why does the app not use a framework?**
A: To remain a single portable file that works offline with no build step and minimal maintenance.

**Q: How are prayer times computed?**
A: The bundled Adhan library with the selected calculation method and Asr school, for the saved coordinates, recalculated on each render. The per-prayer minute offsets from Settings are applied afterwards. Sunnah times come from Adhan's `SunnahTimes`.

**Q: How is the Zakat calculation made?**
A: Net wealth = cash + (gold grams × gold rate) + (silver grams × silver rate) + investments + business receivables − payable debts. Nisab is 612.36 g of silver or 87.48 g of gold at the entered rates; if net wealth reaches Nisab, Zakat due is 2.5%. Nothing is sent anywhere.

**Q: How is the Hijri date computed?**
A: `Intl.DateTimeFormat` with the `islamic-umalqura` calendar for years 1938–2075, with an arithmetic (tabular) fallback outside that range; the user adjustment is applied first.

**Q: Can I embed this in another site?**
A: It is designed as a standalone app. Embedding would require reworking the service worker scope and storage key to avoid collisions.

**Q: Is data synced between devices?**
A: No. Use the backup file to move data manually.

**Q: Does it work without a build?**
A: Yes. The build only regenerates PWA metadata/icons/service worker. You can edit `index.html` and reload.

**Q: How does the audio fallback work?**
A: `speakArabic()` tries, in order: the bundled studio MP3 in `assets/audio/ar/`, then the Quran ayah audio from `cdn.islamic.network`, then `everyayah.com`, then the device's Arabic TTS. Any failure moves to the next tier, and a toast explains if nothing can play. Only one clip or TTS utterance plays at a time.

**Q: Why does the preset dropdown show a “★” item in the Tasbih?**
A: When you use “تسبیح میں پڑھیں” on a name, dua or durood, the tasbih stores that text under a `__custom__` id with a short label. The dropdown renders it as `★ <label>` so the selector always matches the Arabic line; choosing a built-in preset clears it.

**Q: How is the install button hidden inside the APK/WebView?**
A: `isAndroidWebView()` checks the user agent (`; wv`), `android-app://` referrers, `appassets.androidplatform.net`, `file:`/`capacitor:`/`app:` protocols and native bridges. `syncAppShellState()` then adds `html.is-app-shell` and hides `#installPwaBtn`. Standalone PWA mode and `navigator.getInstalledRelatedApps()` are also treated as installed.

**Q: Why do the navigation bars auto-hide?**
A: To give more reading space on phones. They hide on scroll-down and return on scroll-up or near the page edges; they stay visible while a modal is open or the keyboard is up.

**Q: Where is the SEO metadata?**
A: In the `<head>` of `index.html` (title, description, keywords, canonical, Open Graph, Twitter, JSON-LD) plus `robots.txt`, `sitemap.xml` and `assets/images/og-image.png`. No analytics or tracking is added.

---

## 19. Credits, licence and contact

**App concept, content curation and development:** Yasin Ullah — Bannu Software Solutions, Pakistan.
**Contact:** WhatsApp **0336-1593533**

**Libraries and services:** Adhan (prayer times, bundled), Leaflet + OpenStreetMap (map), d3 / d3-flextree / d3-org-chart (family tree), Amiri / Noto Naskh Arabic / Inter fonts (bundled), OpenStreetMap Nominatim (optional online city search), everyayah.com (optional Quran recitation audio), Bootstrap 5 (PHP edition only). The Android build uses AndroidX WebKit; the Windows build uses Electron.

**Acknowledgements:** the classical Seerah, Hadith and Dua sources listed in the app's bibliography.

**Licence:** proprietary, all rights reserved — see the [`LICENSE`](LICENSE) file. Contact the author before redistributing, rebranding or selling the app.

---

## 20. اردو میں مکمل رہنمائی

> یہ حصہ پوری ایپ کی مکمل اردو رہنمائی ہے۔ انگریزی حصے کے ساتھ ساتھ اسے بھی پڑھا جا سکتا ہے۔

### 20.1 تعارف

**سیدنا محمد ﷺ اسلامی مرکز** ایک مکمل، خودمختار اور آف لائن چلنے والی اسلامی ویب ایپلیکیشن ہے۔ اس کا مرکز حضرت محمد ﷺ کی ذاتِ مبارکہ، آپ کی سیرت، ذکر و اذکار، قرآنی آیات، احادیث، دعائیں، اسمائے حسنیٰ، اوقاتِ نماز، قبلہ، ہجری کیلنڈر اور سیرت کوئز ہیں۔

یہ ایپ کسی اسکول، مدرسے یا ادارے کا انتظامی نظام نہیں ہے۔ اس کے بنیادی ورژن میں **نہ کوئی اکاؤنٹ ہے، نہ صارف کے اختیارات (Roles)، اور نہ کوئی سرور**۔ یہ ایک ذاتی اور خاندانی عبادت و معلوماتی ایپ ہے جو جس ڈیوائس پر چلائی جائے، اس پر ہی اپنی ترتیبات محفوظ رکھتی ہے۔ اگر کسی ادارے کو مرکزی نظام، اکاؤنٹس اور ایڈمن پینل درکار ہو تو `php/` والا الگ ورژن موجود ہے (تفصیل 20.14 میں)۔

### 20.1.1 اے پی کے (APK) اور ونڈوز ایگزیکیوٹیبل (EXE) ڈاؤن لوڈ

یہ ایپ اب **براہِ راست موبائل اور کمپیوٹر پر انسٹال** کی جا سکتی ہے۔ دونوں فائلیں **مکمل آف لائن** چلتی ہیں — ڈاؤن لوڈ کے بعد انٹرنیٹ کی کوئی ضرورت نہیں رہتی۔

| پلیٹ فارم | ڈاؤن لوڈ لنک | نوٹ |
|---|---|---|
| **اینڈرائیڈ 7.0 یا نیا** | **[⬇ Prophet-Hub.apk](https://github.com/yasinULLAH/prophet-birth/releases/latest/download/Prophet-Hub.apk)** | فل اسکرین، مکمل آف لائن؛ 340 آڈیو کلپس اے پی کے کے اندر موجود ہیں۔ |
| **ونڈوز 10/11 (64-bit)** | **[⬇ Prophet-Hub-portable-x64.exe](https://github.com/yasinULLAH/prophet-birth/releases/latest/download/Prophet-Hub-portable-x64.exe)** | پورٹیبل: کچھ انسٹال نہیں ہوتا، ایڈمن اجازت کی ضرورت نہیں، USB میں بھی رکھا جا سکتا ہے۔ |

**اینڈرائیڈ پر انسٹال کرنے کا طریقہ:**
1. اوپر دیے گئے لنک سے اے پی کے فائل ڈاؤن لوڈ کریں۔
2. فائل کو کھولیں؛ اینڈرائیڈ پوچھے گا کہ اس براؤزر/فائل مینیجر سے تنصیب کی اجازت دیں — اجازت دیں۔
3. **Install** دبائیں، پھر **Open**۔ ایپ فل اسکرین کھلے گی (سسٹم بارز چھپے ہوں گے؛ دیکھنے کے لیے کنارے سے سوائپ کریں)۔
4. نماز کے اوقات اور قبلہ کے لیے لوکیشن کی اجازت اختیارِی ہے — آپ 70 پہلے سے شامل شہروں میں سے بھی انتخاب کر سکتے ہیں۔

**ونڈوز پر چلانے کا طریقہ:**
1. EXE فائل ڈاؤن لوڈ کریں اور ڈبل کلک کر کے چلائیں — کچھ انسٹال نہیں ہوتا۔
2. **F11** سے فل اسکرین اور **Esc** سے فل اسکرین سے باہر آئیں۔

> ونڈوز اسمارٹ اسکرین (SmartScreen) ایک وارننگ دکھا سکتا ہے کیونکہ EXE پر تجارتی ڈیجیٹل دستخط (code signing) نہیں — **More info → Run anyway** منتخب کریں۔ ہر بلڈ اسی ریپازیٹری کے سورس سے GitHub Actions کے ذریعے بنتی ہے اور ہر ریلیز میں SHA-256 چیک سم موجود ہوتا ہے۔

**نئی ورژن:** آپ کی ہر commit پر GitHub Actions خودکار طور پر نیا ورژن (`v1.0.<build number>`) بنا کر ریلیز کر دیتا ہے۔ تمام پرانے ورژن یہاں دیکھیں: <https://github.com/yasinULLAH/prophet-birth/releases>

### 20.2 بنیادی اصول

- **آف لائن پہلے:** تمام آیات، احادیث، دعائیں اور واقعات خود ایپ کے اندر محفوظ ہیں۔ نماز کے اوقات اور ہجری تاریخ ڈیوائس پر حساب کی جاتی ہے۔ ایک بار کھلنے کے بعد ایپ بغیر انٹرنیٹ بھی چلتی ہے۔
- **رازداری پہلے:** کوئی اکاؤنٹ نہیں، کوئی اشتہار نہیں، کوئی ٹریکنگ نہیں، کوئی تجزیہ (Analytics) نہیں۔ آپ کی ترتیبات اور گنتیاں آپ کے براؤزر میں محفوظ رہتی ہیں۔
- **آسان آغاز:** صرف ایک HTML فائل۔ نہ ڈیٹا بیس، نہ تنصیب، نہ پیچیدہ سیٹ اپ۔
- **چارسو زبانیں:** اردو (ڈیفالٹ، دائیں سے بائیں)، انگریزی، عربی (دائیں سے بائیں) اور انڈونیشی۔
- **اسلامی اور خوبصورت ڈیزائن:** سبز/سنہری رنگ، عربی خطاطی کے فونٹ، نبی ﷺ کی تصاویر نہیں۔
- **رسائی:** کی بورڈ سے استعمال، واضح فوکس، متن بڑھانے کی سہولت، روشن/تاریک تھیم، پرنٹ کے قابل صفحات۔

### 20.3 دو ورژن

| | **اسٹینڈ الون PWA (بنیادی)** | **PHP / MySQL ورژن (اختیاری)** |
|---|---|---|
| فائل | `index.html` | `php/index.php` |
| ضرورت | کوئی بھی جدید براؤزر | PHP + MySQL + ویب سرور |
| اکاؤنٹ | نہیں (ہر براؤزر ایک ذاتی پروفائل) | صارف اور ایڈمن، لاگ ان/رجسٹریشن |
| ڈیٹا | براؤزر کی مقامی اسٹوریج | MySQL ڈیٹا بیس |
| مواد کا انتظام | `index.html` میں موجود فہرستوں میں ترمیم | ایڈمن ڈیش بورڈ سے شامل/ترمیم/حذف |
| آف لائن | مکمل | نہیں |
| انسٹال | ہاں | اسی مینِفسٹ کے ساتھ، جب روٹ سے پیش کیا جائے |

### 20.4 فوری آغاز

1. `index.html` پر ڈبل کلک کریں یا اسے براؤزر میں کھینچیں۔ ایپ فوراً چل جائے گی۔
2. مکمل تجربے (انسٹال اور آف لائن) کے لیے پروجیکٹ فولڈر میں ٹرمینل کھول کر `python -m http.server 8080` چلائیں اور `http://localhost:8080/` کھولیں۔
3. پہلی بار: **نماز و قبلہ → اوقاتِ نماز** میں اپنا شہر منتخب کریں یا **میرا مقام** دبائیں۔
4. اپنے علاقے کا طریقہ حساب اور عصر کا مسلک منتخب کریں۔
5. **ترتیبات** میں زبان، تھیم، فونٹ، ہجری ایڈجسٹمنٹ اور وقت کا فارمیٹ مقرر کریں۔
6. **ترتیبات → بیک اپ ڈاؤن لوڈ** سے اپنی ترتیبات کی محفوظ نقل رکھیں۔

### 20.5 نیویگیشن کا نقشہ

| ٹیب | اندر کیا ہے |
|---|---|
| **ہوم** | چار فوری اوزار (اذکار، زکوٰۃ، کلمے، سنتیں)، ہجری/عیسوی تاریخ، اگلا اسلامی دن، ولادت کا شمار، اگلی عید میلاد، وصال کا شمار، اگلی نماز، آج کا واقعہ، آج کی مسنون عبادات کی چیک لسٹ، آج کا درود، آج کی آیت، آج کی حدیث |
| **سیرت** | سیرت ٹائم لائن، اہلِ بیت و شمائل، سنتیں اور معجزات، سیرت کوئز، ماخذ و کتابیات |
| **نماز و قبلہ** | اوقاتِ نماز و ٹریکر، قبلہ نما، ہجری کیلنڈر و کنورٹر و ہجری عمر، زکوٰۃ کیلکولیٹر |
| **اذکار و حدیث** | تسبیح و درود، صبح و شام اذکار، قرآنی آیات، احادیث، مسنون دعائیں، چھ کلمے و بنیادیات، میری ذاتی دعائیں |
| **اسمائے مبارکہ** | اسمائے حسنیٰ (99)، اسمائے نبی ﷺ (99) |

اوپر کی پٹی میں انسٹال بٹن (جہاں دستیاب ہو)، مکمل تلاش، زبان (UR/EN/AR/ID)، تھیم، بک مارکس اور ترتیبات کے بٹن ہیں۔ موبائل پر نیچے پانچ آئیکن والی پٹی ہے۔

### 20.6 ہوم صفحہ

- **تاریخ پٹی:** ہجری تاریخ (اُم القریٰ کی بنیاد پر، آپ کی ±2 دن ایڈجسٹمنٹ کے ساتھ) اور عیسوی تاریخ، ہفتے کا دن، منتخب زبان میں۔ ایک چپ اگلے اسلامی دن اور باقی دن دکھاتی ہے۔
- **ولادت کا شمار:** 12 ربیع الاول / 20 اپریل 570ء سے گزرا ہوا وقت سال، مہینے، دن، گھنٹے، منٹ، سیکنڈ میں، مسلسل چلتا رہتا ہے۔ نیچے کل دن، کل ماہ اور قمری سال بھی دکھائے جاتے ہیں۔ شیئر کا بٹن خلاصہ بھیجتا ہے۔
- **اگلی عید میلاد النبی ﷺ:** اگلے 12 ربیع الاول تک ماہ، دن، گھنٹے، منٹ، سیکنڈ کا کاؤنٹ ڈاؤن، ساتھ ہجری اور عیسوی تاریخ۔ 12 ربیع الاول کو مبارکباد کا پیغام آ جاتا ہے۔
- **وصال کا شمار:** 12 ربیع الاول 11 ہجری / 8 جون 632ء سے گزرا وقت۔ **"اگلی تاریخ"** دبانے پر وفات کی اگلی ہجری تاریخ (12 ربیع الاول) تک کا کاؤنٹ ڈاؤن کھلتا ہے۔
- **فوری اوزار:** ہوم کے شروع میں چار بڑے بٹن — صبح و شام اذکار (کتنے مکمل ہوئے)، زکوٰۃ کیلکولیٹر، چھ کلمے و بنیادیات، اور سنتیں اور معجزات۔
- **اگلی نماز:** شہر، اگلی نماز کا نام، وقت اور باقی وقت (`گھنٹہ:منٹ:سیکنڈ`)۔ ہر سیکنڈ تازہ ہوتا ہے۔ **سب دیکھیں** نماز کے صفحے پر لے جاتا ہے۔
- **آج سیرت اور تاریخِ اسلام میں:** آج کی ہجری تاریخ سے میل کھانے والا واقعہ دکھاتا ہے۔ اگر آج کوئی واقعہ نہ ہو تو اگلا قریبی اسلامی دن اور باقی دن دکھاتا ہے۔
- **آج کی مسنون عبادات اور اعمال:** چھ روزمرہ نیکیوں کی چیک لسٹ — صبح و شام اذکار، درود، تلاوت، صدقہ/مسکراہٹ، نوافل/وتر، اور باوضو سونا و استغفار۔ ہر ایک پر ٹیپ سے ✓ لگتا ہے، پیش رفت کی پٹی اور `0 / 6` بیج اپڈیٹ ہوتا ہے، اور رات بارہ بجے نئی فہرست آ جاتی ہے۔
- **آج کا درود شریف:** درودِ ابراہیمی اور آج کی کل گنتی۔ **درود پڑھا (+1)** تسبیح کی گنتی بڑھاتا ہے۔ **مکمل تسبیح کھولیں** تسبیح کے صفحے پر لے جاتا ہے۔
- **آج کی قرآنی آیت:** ہر دن ایک آیت (20 آیات میں سے، دن کے حساب سے)، عربی، تلفظ، ترجمہ، حوالہ۔ **▶/⏸** تلاوت چلاتا ہے (انٹرنیٹ ضروری)، **★** محفوظ کرتا ہے، شیئر اور مکمل فہرست کے بٹن موجود ہیں۔
- **آج کی حدیثِ مبارکہ:** ہر دن ایک حدیث، عربی، ترجمہ، مختصر وضاحت اور ماخذ۔ محفوظ کرنے، شیئر کرنے اور تمام احادیث کھولنے کے بٹن۔

### 20.7 سیرت

- **ٹائم لائن:** 50 اہم واقعات (قبل از نبوت 13، مکی دور 17، مدنی دور 20) — ہر واقعے کا عنوان چار زبانوں میں، ہجری اور عیسوی تاریخ، مقام، تفصیل، سبق (جہاں موجود ہو) اور ماخذ۔ تلاش تمام زبانوں کے متن، تاریخ اور مقام پر کام کرتی ہے۔ دور کے فلٹر بٹن الگ کرتے ہیں۔ کسی کارڈ پر ٹیپ کرنے سے تفصیلی ونڈو کھلتی ہے، جہاں سے محفوظ (★)، شیئر اور اگلا/پچھلا واقعہ دیکھا جا سکتا ہے۔
- **اہلِ بیت و شمائل:** چار حصے — نسبِ مبارک و والدین، اولادِ اطہار، امہات المؤمنین، شمائلِ نبوی اور روزمرہ سنتیں۔ یہ معلوماتی حصہ ہے، اس میں تبدیلی محفوظ نہیں ہوتی۔
- **سنتیں اور معجزات:** دو فلٹر — **سنتیں** (10 روزمرہ نبوی سنتیں، ماخذ کے ساتھ) اور **معجزات** (6 معجزات)۔ ہر کارڈ پر عنوان، چار زبانوں میں تفصیل اور حوالہ؛ یہ صرف پڑھنے کا حصہ ہے۔
- **سیرت کوئز:** 30 سوالوں کا ذخیرہ، دو طریقے — **فوری 10** (اتفاق سے 10 سوال) اور **مکمل 30**۔ ہر سوال کے چار جواب، ترتیب ہر بار بدلتی ہے۔ جواب دینے پر صحیح جواب نمایاں، غلط جواب نشان زد اور وضاحت ظاہر ہوتی ہے۔ سکور، بہترین سکور اور پیش رفت دکھائی جاتی ہے؛ بہترین سکور محفوظ رہتا ہے۔ آخر میں نتیجہ، فیصد، **غلط سوالوں کی دہرائی** (صحیح جواب و وضاحت کے ساتھ) اور دوبارہ کھیلنے کا بٹن۔
- **ماخذ و کتابیات:** قرآن کریم، صحیح بخاری، صحیح مسلم، شمائل محمدیہ، سیرت ابن ہشام، الرحيق المختوم، سنن کی کتابیں اور حصن المسلم، ہر ایک کے مختصر تعارف کے ساتھ۔

### 20.8 نماز و قبلہ

**اوقاتِ نماز**
- **شہر کی تلاش:** 70 بلٹ اِن شہروں سے فوری تجاویز۔ کسی شہر کے انتخاب پر اس کا طریقہ حساب اور عصر کا مسلک بھی خودبخود لگ جاتا ہے۔ **تلاش** پہلے بلٹ اِن فہرست دیکھتی ہے، پھر انٹرنیٹ سے کوئی بھی شہر ڈھونڈتی ہے (8 سیکنڈ کی حد)۔ **میرا مقام** GPS کی اجازت مانگ کر مقام لیتا ہے اور شہر کا نام حاصل کرتا ہے۔
- **شہر محفوظ:** موجودہ شہر کو چپ کے طور پر محفوظ کرتا ہے۔ شروع میں مکہ، مدینہ اور لاہور محفوظ ہیں؛ زیادہ سے زیادہ 12 شہر۔ چپ پر ٹیپ سے شہر بدلیں، **×** سے ہٹائیں۔
- **طریقہ حساب:** 12 طریقے — کراچی، مسلم ورلڈ لیگ، اُم القریٰ، ISNA، مصری، دبئی، کویت، قطر، سنگاپور، تہران، دیانت (ترکی)، موون سائٹنگ کمیٹی۔
- **عصر کا مسلک:** حنفی یا شافعی/جمہور۔
- **منٹ ایڈجسٹمنٹ:** ترتیبات میں ہر نماز کے لیے −30 سے +30 منٹ تک الگ ایڈجسٹمنٹ، تاکہ اوقات آپ کی مسجد سے میل کھائیں۔
- **آج کے اوقات:** فجر، طلوعِ آفتاب، ظہر، عصر، مغرب، عشاء؛ موجودہ نماز نمایاں۔ ساتھ **سحری** (فجر تک) اور **افطار** (مغرب) اور **نصف شب** و **آخری تہائی** (تہجد)۔
- **🔔 نماز الرٹ:** آن ہونے پر، ایپ کھلی ہونے کی صورت میں نماز کے وقت کے تقریباً 5 سیکنڈ کے اندر نرم آواز اور پیغام دیتا ہے (ایک نماز کے لیے ایک بار روزانہ)۔ یہ صرف ایپ کے کھلے ہونے پر کام کرتا ہے؛ کوئی پس منظر (Background) نوٹیفکیشن نہیں۔
- **ماہانہ جدول:** آج سے 30 دن کا جدول — عیسوی تاریخ، ہجری تاریخ اور چھ اوقات، آج کی سطر نمایاں۔ **CSV** سے جدول اسپریڈ شیٹ میں محفوظ، **پرنٹ / PDF** سے صاف پرنٹ۔
- **باقی وقت:** "باقی وقت برائے [نماز]: گھنٹہ:منٹ:سیکنڈ"؛ عشاء کے بعد اگلے دن فجر کا شمار۔ شیئر سے اوقات بھیجے جا سکتے ہیں۔
- **روزانہ نماز ٹریکر:** پانچ نمازوں کے بٹن؛ ٹیپ کرنے پر نشان لگتا/ہٹتا ہے۔ پیش رفت کی پٹی، آج کی فیصد اور **مسلسل دن** کا بیج۔ نیچے **گزشتہ 7 دن کی پٹی** — کسی بھی دن پر ٹیپ کر کے اس تاریخ کا ریکارڈ دیکھیں یا بدلیں۔
- **قضا نمازوں کا ریکارڈ:** فجر، ظہر، عصر، مغرب، عشاء اور وتر کے الگ شمار؛ **+ / −** سے بڑھائیں/گھٹائیں، کل تعداد کا بیج، اور فوراً محفوظ۔

**قبلہ**
- قبلہ کا زاویہ (ڈگری اور سمت) اور خانہ کعبہ سے فاصلہ (کلومیٹر)۔
- کمپاس ڈائل؛ سینسر نہ ہو تو شمال سے جامد سمت۔ **لائیو کمپاس** موبائل کے سینسر کی اجازت لے کر سوئی کو زندہ گھماتا ہے (آئی فون پر اجازت کا بٹن دبانا ضروری)۔
- **نقشہ:** لیفلیٹ کا نقشہ، آپ کا مقام، کعبہ اور دونوں کے درمیان سیدھی لائن۔ نقشے کی ٹائلیں انٹرنیٹ سے آتی ہیں؛ زاویہ اور فاصلہ آف لائن بھی درست رہتے ہیں۔ **مقام اپڈیٹ** سے GPS دوبارہ چلتا ہے۔

**ہجری کیلنڈر و کنورٹر**
- مہینے کا گرڈ، ہجری دن کے ساتھ چھوٹی عیسوی تاریخ، آج کا دن نمایاں، اسلامی واقعات والے دنوں پر نقطہ۔ پچھلا/اگلا مہینہ اور **آج**۔
- **کسی دن پر کلک** کرنے سے اس کی مکمل ہجری و عیسوی تاریخ اور واقعہ دکھتا ہے، اور دونوں کنورٹر فارم اسی تاریخ سے بھر جاتے ہیں۔
- **عیسوی سے ہجری** اور **ہجری سے عیسوی** دونوں طرف تبدیل؛ غلط تاریخ پر پیغام۔
- **ہجری عمر کیلکولیٹر:** عیسوی تاریخِ پیدائش درج کریں؛ مکمل ہجری تاریخِ پیدائش، ہجری (قمری) عمر، عیسوی عمر اور اگلی ہجری سالگرہ کے دن باقی دکھائے جاتے ہیں۔
- **آنے والے اہم اسلامی ایام:** اگلے چھ دن، ہجری و عیسوی تاریخ اور باقی دنوں کے ساتھ۔
- بارہ مستقل اسلامی تاریخیں: نیا اسلامی سال، عاشورہ، میلاد النبی ﷺ، معراج، شبِ براءت، رمضان کا آغاز، بدر، فتح مکہ، لیلۃ القدر، عید الفطر، یومِ عرفہ، عید الاضحیٰ۔

**زکوٰۃ اور فطرانہ کیلکولیٹر**
- **کرنسی:** PKR، USD، SAR، AED، GBP، EUR، INR، IDR یا BDT۔
- **نصاب کی بنیاد:** چاندی (612.36 گرام / 52.5 تولہ) یا سونا (87.48 گرام / 7.5 تولہ)؛ نصاب آپ کے درج کردہ فی گرام نرخ سے حساب ہوتا ہے۔
- **اموال:** نقد و بینک بیلنس، سونا (گرام)، چاندی (گرام)، سرمایہ کاری/شیئرز/بچت، تجارت کا سامان و وصولیاں، اور واجب الادا قرض (منہا)۔
- خلاصہ: کل اموال، قرض، خالص مال، نصاب، اہلیت اور **2.5%** زکوٰۃ۔ ہر تبدیلی پر فوراً حساب اور ڈیوائس پر محفوظ۔
- **صدقہ فطر:** افرادِ خانہ × فی کس شرح = کل فطرانہ۔
- **شیئر** سے خلاصہ بھیجیں؛ **ری سیٹ** سے ڈیفالٹ اعداد واپس۔
- یاد رکھیں: یہ حساب کتاب کا آلہ ہے، فتویٰ نہیں؛ نصاب، حول اور قابلِ زکوٰۃ اموال کی تفصیل علماء سے پوچھیں۔

### 20.9 اذکار، قرآن، حدیث اور دعائیں

**ڈیجیٹل تسبیح**
- بڑا دائرہ، گھومتی پیش رفت، موجودہ گنتی اور ہدف (`/ 33`، `/ 100` یا `∞`)۔
- **آٹھ تسبیحیں (presets):** درود، سبحان اللہ، الحمد للہ، اللہ اکبر، استغفر اللہ، تہلیل، تسبیح و حمد، حوقلہ — ہر ایک کے ساتھ عربی متن، مطلب اور ڈیفالٹ ہدف۔ آپ کی ذاتی دعائیں بھی اسی فہرست میں آ جاتی ہیں۔
- ہدف کے بٹن: 33، 99، 100، 313، ∞، اور **ہدف** سے کوئی بھی عدد (0 سے 100,000؛ 0 = لامحدود)۔ **−1** گنتی کم کرتا ہے؛ **ری سیٹ** صرف موجودہ چکر صفر کرتا ہے (آج کا اور مجموعی شمار محفوظ)۔
- **تسبیحِ فاطمہ (33×):** یہ بٹن 33 سبحان اللہ → 33 الحمد للہ → 34 اللہ اکبر کا خودکار چکر چلاتا ہے۔
- **آواز** اور **وائبریشن** کے الگ الگ بٹن۔ تسبیح کے صفحے پر **Spacebar** بھی گنتی بڑھاتا ہے۔
- ہدف پورا ہونے پر چکر مکمل: گنتی صفر، چکر +1، مبارکباد کا پیغام اور خاص آواز/وائبریشن۔
- اعداد: **آج کا کل**، **چکر مکمل**، **مجموعی اذکار**، اور **گزشتہ 7 دنوں کے اذکار** کا نقشہ (بار چارٹ)۔ "آج کا" رات بارہ بجے خود صفر ہو جاتا ہے؛ باقی اور سات دن کی تاریخ محفوظ رہتی ہے۔

**صبح و شام اذکار (58)**
- پانچ گروہ: **صبح** (18)، **شام** (15)، **بعد از نماز** (10)، **سونے سے پہلے** (9)، **بیداری و روزمرہ** (6)۔
- ہر کارڈ پر عربی متن، تلفظ، ترجمہ، فضیلت، ماخذ، مطلوبہ تکرار (مثلاً 3، 7، 33 یا 34 بار) اور ہر کارڈ پر 🔊 اسٹوڈیو آڈیو۔
- گنتی کے بٹن پر ٹیپ کریں؛ مطلوبہ تعداد پوری ہونے پر کارڈ مکمل، خاص آواز/کمپن اور پیغام۔ مکمل کارڈ دوبارہ ٹیپ کرنے سے اس کی گنتی صفر ہو جاتی ہے۔
- پیش رفت کی پٹی اور `مکمل / کل` قطار؛ ہوم کے فوری اوزار پر مجموعی پیش رفت (0 / 58)۔
- **ری سیٹ** موجودہ گروہ صفر کرتا ہے؛ **تلاش** تمام گروہوں میں ذکر ڈھونڈتی ہے۔ رات بارہ بجے سب نئے دن کے لیے صفر ہو جاتا ہے اور بیک اپ میں شامل ہے۔

**درود و صلوٰۃ شریف (6)**
درودِ ابراہیمی، مختصر درود، روزانہ کا مختصر درود، نبیِ اُمّی پر درود، مسجد میں داخلے کا درود، اور قرآنی حکمِ درود (الاحزاب 56)۔ ہر ایک پر عربی، تلفظ، ترجمہ، ماخذ؛ اور تین بٹن: **تسبیح میں پڑھیں**، **کاپی**، **شیئر**۔

**قرآنی آیات (20)**
تین گروہ: شانِ رسالت ﷺ (7)، حفاظت و سکون (5)، مختصر سورتیں (8 — فاتحہ، عصر، کوثر، اخلاص، فلق، ناس، قدر، نصر)۔ **قاری** منتخب کریں: مشاری العفاسی، عبدالباسط، محمود الحصری یا سعد الغامدی (یاد رکھا جاتا ہے)۔ تلاش، ہر آیت کے ساتھ عربی، تلفظ، ترجمہ، حوالہ، تلاوت (▶/⏸)، محفوظ (★)، کاپی اور شیئر۔ تلاوت انٹرنیٹ سے چلتی ہے۔

**احادیث (40)**
گروہ: درود، ایمان، اخلاق، عبادت، رحمت، علم۔ تلاش، عربی، ترجمہ، وضاحت، ماخذ، محفوظ، کاپی، شیئر۔ **بے ترتیب حدیث** ایک حدیث دکھاتا ہے اور **تمام احادیث دکھائیں** سے پوری فہرست واپس آ جاتی ہے۔

**مسنون دعائیں (24)**
گروہ: روزمرہ، صبح و شام، سفر و گھر، استغفار، صحت و عافیت۔ ہر دعا کے ساتھ عربی، تلفظ، ترجمہ، ماخذ، ہدف، محفوظ، کاپی اور شیئر؛ دعا کو ہدف کے ساتھ تسبیح میں بھی کھولا جا سکتا ہے۔

**چھ کلمے و بنیادیات**
تین حصے: **چھ کلمے** (طیبہ، شہادت، تمجید، توحید، استغفار، ردِ کفر) — عربی، تلفظ، ترجمہ، **تلفظ سنیں (🔊)**، کاپی اور شیئر؛ **ارکانِ اسلام (5) و ایمان (6)**؛ اور **وضو کے مراحل** کے ساتھ ہر نماز کی سنت/فرض/بعد کی سنت/وتر رکعات کا جدول۔

**میری ذاتی دعائیں**
**+ نیا ذکر / دعا** سے فارم کھلیں: عنوان (لازمی، 120 حروف تک)، عربی متن (لازمی، 1200 تک)، ترجمہ یا نوٹ (اختیاری، 1000 تک)، تسبیح کا ہدف (0 سے 10,000؛ 0 کا مطلب لامحدود)۔ محفوظ کرنے پر کارڈ بن جاتا ہے؛ **ترمیم**، **حذف** (تصدیق کے بعد)، **کاپی** اور **تسبیح میں پڑھیں** موجود ہیں۔ ذاتی دعائیں ڈیوائس پر محفوظ اور بیک اپ میں شامل ہوتی ہیں۔ شروع میں یہ فہرست خالی ہوتی ہے۔

### 20.10 اسمائے مبارکہ

- **اسمائے حسنیٰ (99):** ہر کارڈ پر نمبر، عربی، تلفظ اور مطلب۔ **★** محفوظ کرنے اور **⎘** کاپی کرنے کے بٹن۔ تلاش عربی، تلفظ اور معانی پر۔ **پسندیدہ** صرف محفوظ نام دکھاتا ہے۔
- **اسمائے نبی ﷺ (99):** وہی ترتیب، تلاش، محفوظ، کاپی، تفصیلی ونڈو اور پسندیدہ فلٹر۔
- **نام کی تفصیلی ونڈو:** کارڈ پر ٹیپ کریں — عربی، تلفظ، چار زبانوں میں مطلب، **🔊 تلفظ**، **تسبیح میں گنیں**، محفوظ اور کاپی۔
- **فلیش کارڈ:** ایک وقت میں ایک نام، عربی، تلفظ، موجودہ زبان میں مطلب اور دوسری زبان میں مطلب۔ **پچھلا / اگلا / بے ترتیب**، پیش رفت، **🔊 تلفظ**، **حفظ موڈ** (مطلب چھپا رہے، کارڈ ٹیپ کرنے پر ظاہر ہو)، اور ڈیسک ٹاپ پر **← / →** تیر کے بٹن۔

### 20.11 ترتیبات اور ڈیٹا

| ترتیب | اختیارات | اثر |
|---|---|---|
| زبان | اردو، انگریزی، عربی، انڈونیشی | پوری ایپ اور مواد کی زبان؛ اردو/عربی کے لیے دائیں سے بائیں؛ محفوظ رہتی ہے |
| تھیم | روشنی، تاریک، سسٹم | فوراً لاگو؛ سسٹم ڈیوائس کی ترتیب پر چلتا ہے |
| فونٹ سائز | A− / A+ (8% قدم)، ڈیفالٹ 100% | پورا انٹرفیس چھوٹا/بڑا؛ 84% سے 132% کے درمیان |
| ہجری ایڈجسٹمنٹ | −2 سے +2 | رویتِ ہلال کے فرق کے مطابق تاریخ؛ پٹی، کیلنڈر، آنے والے دن اور میلاد پر اثر |
| وقت کا فارمیٹ | 12h / 24h | تمام اوقات اور کاؤنٹ ڈاؤن |
| نماز کے منٹ | ہر نماز −30 سے +30 | اوقات کو مقامی مسجد کے مطابق درست کرنا؛ ہوم کارڈ، کاؤنٹ ڈاؤن، ماہانہ جدول اور الرٹ پر اثر |
| تاریخیں | ولادت اور وصال (عیسوی) | ہوم کے شمار دوبارہ حساب؛ غلط یا الٹی تاریخیں مسترد؛ **ڈیفالٹ تاریخیں** اصل تاریخیں واپس |
| بیک اپ | JSON فائل ڈاؤن لوڈ | پوری ذاتی حالت ایک فائل میں |
| بحال کریں | بیک اپ فائل منتخب | درست فائل ہونے کی جانچ کے بعد حالت بدلتی ہے (ضم نہیں ہوتی)؛ کامیابی/ناکامی کا پیغام |
| تمام ڈیٹا صاف کریں | تصدیق | ترتیبات، تسبیح، بک مارکس، ذاتی دعائیں، محفوظ شہر، نماز لاگ، قضا لاگ، اذکار پیش رفت، روزمرہ سنتیں، زکوٰۃ کے اعداد اور کوئز کا بہترین سکور — سب ڈیفالٹ |

### 20.12 عالمی سلوک

- **مکمل تلاش:** اوپر کے تلاش کے نشان یا **Ctrl/Cmd + K** سے پوری ایپ میں ایک ساتھ تلاش — سیرت، قرآن، حدیث، دعائیں، اسمائے اللہ، اسمائے نبی ﷺ اور چھ کلمے۔ نتیجے پر ٹیپ کرنے سے متعلقہ صفحہ اور item کھل جاتا ہے۔
- **بک مارکس:** چھ قسمیں — قرآن، حدیث، دعا، سیرت، اسمائے اللہ، اسمائے نبی ﷺ۔ اوپر کے بٹن سے مشترکہ فہرست، بیج پر کل تعداد، **⎘** سے کاپی اور **✕** سے ہٹانا۔ ناموں کا "پسندیدہ" فلٹر اسی ڈیٹا پر چلتا ہے۔
- **تلفظ:** نام کی تفصیل، فلیش کارڈ اور کلمے کے کارڈ براؤزر کی آواز (speech synthesis) سے عربی تلفظ سناتے ہیں، جہاں دستیاب ہو۔
- **شیئر:** ڈیوائس کی شیئر سہولت، ورنہ متن کاپی اور پیغام۔
- **کاپی:** ہر کاپی پر تصدیقی پیغام۔
- **ونڈوز:** ✕، باہر ٹیپ یا Escape سے بند؛ کھلی ونڈو میں صفحہ سکرو نہیں ہوتا۔
- **پرنٹ:** پرنٹ میں اوپر/نیچے کی پٹیاں، بٹن، فلٹر اور تلاش چھپ جاتے ہیں؛ کارڈ صاف چھپتے ہیں۔ ماہانہ جدول کا اپنا پرنٹ ونڈو ہے۔
- **محفوظ کاری:** ہر تبدیلی فوراً محفوظ ہوتی ہے۔
- **دن کی تبدیلی:** رات بارہ بجے روزانہ گنتی، "آج کا واقعہ"، کیلنڈر اور آج کی آیت/حدیث خود تازہ ہو جاتے ہیں۔
- **ابتدائی مقام:** جب تک شہر یا GPS منتخب نہ ہو، مکہ مکرمہ فرض کیا جاتا ہے۔

### 20.13 مواد کی فہرست

| مواد | تعداد |
|---|---|
| سیرت کے واقعات | 50 (قبل از نبوت 13 / مکی 17 / مدنی 20) |
| اہلِ بیت و شمائل کے حصے | 4 (13 معلومات) |
| سنتیں | 10 |
| معجزات | 6 |
| سیرت کوئز | 30 سوال (فوری 10 / مکمل 30) |
| ماخذ و کتابیات | 8 |
| قرآنی آیات | 20 (4 قاری) |
| احادیث | 65 (8 موضوعات، ناظر و درجہ کے ساتھ) |
| مسنون دعائیں | 24 |
| صبح و شام اذکار | 58 (5 گروہ) |
| چھ کلمے | 6 (+ 5 ارکانِ اسلام، 6 ایمان، وضو و رکعات) |
| درود | 6 |
| تسبیح کے presets | 8 (+ ذاتی دعائیں) |
| اسمائے حسنیٰ | 99 |
| اسمائے نبی ﷺ | 99 |
| اسٹوڈیو عربی MP3 | 340 (آف لائن، تقریباً 9.2 MB) |
| بلٹ اِن شہر | 70 |
| اسلامی تاریخیں | 12 |
| انٹرفیس کے متن | 324 (چار زبانوں میں) |
| روزمرہ سنتوں کی چیک لسٹ | 6 |
| قضا کی اقسام | 6 (فجر، ظہر، عصر، مغرب، عشاء، وتر) |
| زکوٰۃ کی کرنسیاں | 9 |
| ڈیفالٹ محفوظ شہر | 3 (مکہ، مدینہ، لاہور) |
| محفوظ شہروں کی حد | 12 |
| ذاتی دعاؤں کی حد | 100 |
| بک مارک اقسام | 6 |

### 20.14 اختیاری PHP / MySQL ورژن

`php/` فولڈر اسی خیال کا سرور والا ورژن ہے:

- **سیٹ اپ:** MySQL میں `islamic_hub` ڈیٹا بیس بنائیں، `php/db.sql` درآمد کریں (یا پہلی بار چلنے پر `php/index.php` خود ٹیبل اور نمونہ مواد بنا دیتا ہے)، اور `php/index.php`، `php/hadith.php`، `php/quran.php` کے اوپر ڈیٹا بیس کی تفصیل درج کریں (ڈیفالٹ `localhost` / `root` / `root`)۔ `php/` فولڈر کو PHP کے ساتھ چلائیں۔
- **اکاؤنٹس:** عام صارفین کے لیے رجسٹریشن اور لاگ ان؛ الگ `admins` ٹیبل۔ سیشن `php/sessions/` میں؛ پاس ورڈ `password_hash` سے محفوظ۔
- **یوزر ڈیش بورڈ:** پسندیدہ آیات/احادیث/دعائیں، ذاتی ذکر اور روزانہ ہدف، محفوظ نماز کے مقامات۔
- **ایڈمن ڈیش بورڈ:** مواد کی میز (احادیث، آیات، دعائیں، کوئز، سیرت، اسمائے حسنیٰ، اسمائے نبی، اسلامی تاریخیں، صارفین، ایڈمنز وغیرہ) منتخب کر کے شامل، ترمیم اور حذف۔
- **مواد کے صفحات:** `hadith.php` اور `quran.php` — تلاش، ماخذ/سورت فلٹر، کاپی، اور قرآن میں آڈیو۔
- **بیک اپ/بحالی:** صرف ایڈمن کے لیے SQL بیک اپ ڈاؤن لوڈ اور اپ لوڈ کے ذریعے بحالی (انتباہ: بحالی موجودہ ڈیٹا بیس کو بدل دیتی ہے)۔
- **فرق:** نہ آف لائن، نہ چار زبانوں والا مواد، اور پرانا Bootstrap ڈیزائن۔
- **اہم:** ڈیفالٹ پاس ورڈ صرف ڈویلپمنٹ کے لیے ہیں؛ انٹرنیٹ پر لگانے سے پہلے تبدیل کریں۔

### 20.15 آف لائن اور انٹرنیٹ

- **آف لائن:** تمام مواد، نماز کے اوقات، سحری/افطار، نصف شب و تہجد، قبلہ کا زاویہ و فاصلہ، ہجری تاریخ، کیلنڈر، کنورٹر، ہجری عمر، زکوٰۃ کا حساب، تسبیح، اذکار، ذاتی دعائیں، بک مارکس، نماز و قضا ٹریکر، روزمرہ سنتیں، کوئز، بیک اپ — سب آف لائن۔ ایک بار کھلنے کے بعد ایپ کا ڈھانچہ بھی محفوظ ہو جاتا ہے۔
- **انٹرنیٹ درکار:** شہر کی آن لائن تلاش، GPS سے شہر کا نام، نقشے کی ٹائلیں، قرآنی تلاوت، گوگل فونٹ (ورنہ متبادل فونٹ)، اور اپ ڈیٹ کی جانچ۔
- نماز کا حساب کتاب کرنے والی لائبریری ایپ کے ساتھ محفوظ ہے، اس لیے نماز کے اوقات کبھی انٹرنیٹ پر منحصر نہیں۔

### 20.16 انسٹال (ایپ کی طرح) اور اپ ڈیٹ

- **اینڈرائیڈ/کروم/ایج:** مینو → *Install app* یا *Add to Home screen*۔
- **آئی فون/آئی پیڈ (سفاری):** Share → *Add to Home Screen*۔
- **کمپیوٹر کروم/ایج:** ایڈریس بار میں انسٹال کا آئیکن۔
- انسٹال کے بعد ایپ الگ ونڈو میں کھلتی ہے، اپنے آئیکن، رنگ اور پورٹریٹ ترتیب کے ساتھ۔
- **اپ ڈیٹ:** نئی فائل اپ لوڈ کرنے پر براؤزر نیا ورژن لیتا ہے (کھلتے وقت، واپس آنے پر، اور ہر 30 منٹ بعد)؛ پرانا کیش صاف ہو جاتا ہے اور صفحہ ایک بار خود تازہ ہو تا ہے۔
- **اپ ڈیٹ بنانا:** `index.html` یا مواد بدلنے کے بعد روٹ والی `.pyw` فائل چلائیں؛ یہ آئیکن، `manifest.json`، `sw.js`، `version.json` اور HTML کے ٹیگ دوبارہ بنا دیتی ہے۔ پھر بدلی ہوئی فائلیں سرور پر اپ لوڈ کریں۔

### 20.17 درستیاں، حدود اور ذمہ داری

- نماز کے اوقات **حساب شدہ** ہیں، مشاہدہ شدہ نہیں؛ طریقہ، مسلک، مقام اور ڈیوائس کے وقت پر منحصر ہیں۔ جماعت کے اوقات کے لیے اپنی مسجد یا مستند کیلنڈر سے تصدیق کریں؛ ضرورت ہو تو منٹ ایڈجسٹمنٹ استعمال کریں۔
- **زکوٰۃ کیلکولیٹر ایک مددگار آلہ ہے، فتویٰ نہیں۔** نصاب، حول (ایک قمری سال) اور زکوٰۃ کے قابل اموال کی تفصیل کے لیے مستند علماء سے رجوع کریں۔
- ہجری تاریخ اُم القریٰ/حسابی ہے؛ مقامی رویت ایک دن آگے پیچھے ہو سکتی ہے — ایڈجسٹمنٹ استعمال کریں۔ ایپ سرکاری رویتِ ہلال کا ذریعہ نہیں۔
- مواد منتخب ہے، ہر چیز کا انسائیکلوپیڈیا نہیں؛ حوالے دیے گئے ہیں تاکہ اصل کتابوں میں تصدیق کی جا سکے۔
- ترجمے سمجھنے کے لیے ہیں؛ احکام اور عبادات کی تفصیل کے لیے علماء سے رجوع کریں۔
- کوئز تعلیمی ہے، کوئی سند یا امتحان نہیں۔
- **کوئی پش نوٹیفکیشن نہیں**؛ نماز الرٹ صرف ایپ کھلی ہونے پر۔
- قرآنی تلاوت تیسرے فریق کے سرور سے چلتی ہے، آف لائن نہیں (جب تک براؤزر نے محفوظ نہ کر لیا ہو)۔
- یہ کثیر صارف نظام نہیں؛ ایک براؤزر پروفائل کا ڈیٹا سب کے لیے ایک ہی ہے۔ مشترکہ ڈیوائس پر رازداری کا خیال رکھیں۔
- **لائسنس:** یہ ریپوزٹری ملکیتی (proprietary) ہے؛ تفصیل `LICENSE` فائل میں ہے۔ تمام حقوق محفوظ ہیں؛ دوبارہ تقسیم، نئی برانڈنگ یا فروخت سے پہلے مصنف سے رابطہ کریں۔

### 20.18 مسائل کا حل

| مسئلہ | وجہ | حل |
|---|---|---|
| نماز کے اوقات غلط | غلط شہر/طریقہ/مسلک یا ڈیوائس کا وقت/ٹائم زون | شہر دوبارہ منتخب کریں، طریقہ و مسلک دیکھیں، ڈیوائس کا ٹائم زون درست کریں |
| GPS مقام نہیں دیتا | اجازت نہیں یا غیر محفوظ کنکشن | مقام کی اجازت دیں، HTTPS/localhost استعمال کریں، یا شہر خود منتخب کریں |
| لائیو کمپاس نہیں گھومتا | سینسر نہیں یا اجازت نہیں | **لائیو کمپاس** دبا کر اجازت دیں؛ ورنہ جامد سمت استعمال کریں |
| نقشہ خالی | آف لائن یا ٹائل بلاک | انٹرنیٹ سے جڑیں؛ زاویہ اور فاصلہ پھر بھی کام کریں گے |
| تلاوت نہیں چلتی | آف لائن یا سرور بلاک | انٹرنیٹ سے جڑ کر دوبارہ کوشش کریں |
| شہر نہیں ملتا | انٹرنیٹ نہیں یا نام مختلف | 70 بلٹ اِن شہروں میں سے منتخب کریں یا آسان نام لکھیں |
| انسٹال کا آپشن نہیں | `file://` سے کھولا یا براؤزر معاون نہیں | HTTPS/localhost اور کروم/سفاری استعمال کریں |
| تبدیلیاں غائب | براؤزر ڈیٹا صاف، پرائیویٹ ونڈو، یا دوسرا براؤزر/ڈیوائس | بیک اپ سے بحال کریں؛ پرائیویٹ ونڈو سے بچیں |
| بحالی ناکام | فائل درست بیک اپ نہیں | **بیک اپ ڈاؤن لوڈ** والی فائل استعمال کریں، اس میں ترمیم نہ کریں |
| اپ ڈیٹ نظر نہیں آئی | پرانا کیش | صفحہ ری لوڈ کریں، تمام ٹیب بند کر کے دوبارہ کھولیں، یا سائٹ ڈیٹا صاف کریں |
| فونٹ مزید نہیں بڑھتا | حد (84%–132%) | **ڈیفالٹ** دبا کر دوبارہ بڑھائیں |
| آج کی گنتی صفر | رات بارہ بجے کی تبدیلی (ارادے کے مطابق) | مجموعی اور چکر محفوظ ہیں؛ یہ معمول ہے |
| نماز الرٹ نہیں بولا | ایپ بند تھی، آواز بند، یا وقت رہ گیا | ایپ کھلی رکھیں، آواز آن کریں، اور کاؤنٹ ڈاؤن کو بنیادی ذریعہ سمجھیں |
| اوقات چند منٹ آگے پیچھے | مقامی مسجد کا معمول مختلف | ترتیبات → نماز کے منٹ ایڈجسٹمنٹ سے وہ نماز ± منٹ درست کریں |
| زکوٰۃ صفر دکھاتی ہے | مال نصاب سے کم ہے یا سونے/چاندی کی قیمت خالی ہے | موجودہ نرخ اور تمام اموال درج کریں؛ نصاب کا بیج دیکھیں |
| عربی تلفظ کی آواز نہیں | ڈیوائس میں عربی آواز نصب نہیں | سسٹم میں عربی voice نصب کریں، ورنہ تلفظ لکھا ہوا پڑھیں |
| اذکار کی گنتی صفر | رات بارہ بجے کی تبدیلی (ارادے کے مطابق) | یہ معمول ہے؛ ہر نئے دن نئی گنتی |
| اوپر/نیچے کی پٹیاں غائب | نیچے اسکرول کرنے پر نیویگیشن خود چھپ جاتی ہے | اوپر اسکرول کریں یا صفحے کے کنارے کے قریب لے جائیں؛ پٹیاں واپس آ جائیں گی |
| APK/ویب ویو میں انسٹال بٹن نہیں | ایپ کو نصب شدہ شیل میں چلتی پہچان کر بٹن چھپا دیا جاتا ہے | یہ درست رویہ ہے؛ APK خود نصب کریں |
| پہلی بار کھلنے میں وقت | سروس ورکر تمام 340 اسٹوڈیو MP3 (تقریباً 9.2 MB) پیشگی محفوظ کرتا ہے | پہلی بار مکمل ہونے دیں؛ بعد میں فوری کھلے گی |
| تسبیح میں ★ آئٹم | نام/دعا/درود "تسبیح میں پڑھیں" سے بھیجا گیا | یہ درست ہے؛ اس سے فہرست اور عربی متن ہم آہنگ رہتے ہیں |
| اسٹوڈیو آڈیو چلتی ہے مگر تلاوت نہیں | قرآنی تلاوت CDN سے آتی ہے | انٹرنیٹ سے جڑیں یا مختصر سورت منتخب کریں جس کی آف لائن کلپ موجود ہے |

### 20.19 رابطہ

**یاسین اللہ** — بنوں سافٹ ویئر سلوشنز، پاکستان
واٹس ایپ: **0336-1593533**

### 20.20 نئی بہتریاں — دسمبر 2026 کی اپ ڈیٹ

پہلی اشاعت کے بعد ایپ میں یہ اضافے اور بہتریاں کی گئی ہیں (سب پہلے سے `index.html` میں موجود ہیں):

- **سیرت:** ٹائم لائن 24 سے بڑھا کر **50 واقعات** (قبل از نبوت 13، مکی 17، مدنی 20)۔
- **حدیث:** 40 سے بڑھا کر **65 مستند احادیث**، **8 موضوعات**، ناظر اور درجہ کے ساتھ۔
- **اذکار:** 20 سے بڑھا کر **58 مسنون اذکار**، **5 گروہ** (صبح 18، شام 15، بعد از نماز 10، سونے سے پہلے 9، بیداری و روزمرہ 6)۔
- **علمی تاریخیں:** ولادت و وصال کے **15 اقوال** (ولادت 7، وصال 4، عمر و واقعات 4) اور **8 اجماعی بیانات**؛ ترتیبات سے قابل انتخاب۔
- **آڈیو:** **340 اسٹوڈیو مرد عربی MP3** (~9.2 MB) — اسمائے مبارکہ، احادیث، دعائیں، کلمے، درود، اذکار اور تسبیح؛ سب **آف لائن** کے لیے پیشگی محفوظ۔
- **آڈیو انجن:** چار درجے — اسٹوڈیو کلپ → `cdn.islamic.network` → `everyayah.com` → ڈیوائس عربی TTS؛ ایک وقت میں صرف ایک تلاوت۔
- **تسبیح:** نام/دعا/درود "تسبیح میں پڑھیں" کرنے پر فہرست میں **★ اندراج** بنتا ہے، اس لیے منتخب آئٹم اور عربی متن ہمیشہ مطابق رہتے ہیں؛ عربی الفاظ کی درستی بھی کی گئی۔
- **موبائل:** اوپر/نیچے کی نیویگیشن **اسکرول پر خود چھپتی/واپس آتی** ہے، **Android safe-area** (ناٹچ/اسٹیٹس بار) کا مکمل خیال، کی بورڈ کھلنے پر نیچے کی پٹی چھپ جاتی ہے۔
- **APK/ویب ویو:** نصب شدہ ایپ میں **انسٹال بٹن خود چھپ جاتا ہے**۔
- **SEO:** عنوان، تفصیل، کلیدی الفاظ، canonical، **Open Graph/Twitter** پری ویو، **JSON-LD** اسکیما، `robots.txt`، `sitemap.xml` اور 1200×630 سوشل تصویر۔
- **بلڈ:** سروس ورکر اب تمام مقامی آڈیو پیشگی محفوظ کرتا ہے؛ ہر بلڈ پر `version.json` اپ ڈیٹ ہوتا ہے۔

---

<div align="center">

**سیدنا محمد ﷺ اسلامی مرکز** — سیرت، ذکر، قرآن، حدیث اور عبادت ایک جگہ
*For the love of the Prophet ﷺ — built to be beneficial, private and available everywhere.*

</div>


---

## 🤲 Dua for Acceptance | دعائے قبولیت و التجا

> **وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ**
>
> *"Wa idh yarfa'u Ibrāhīmu al-qawā'ida mina al-bayti wa Ismā'īl, Rabbanā taqabbal minnā innaka anta as-Samī'u al-'Alīm."*
>
> **English Translation:** "And [mention] when Ibrāhīm was raising the foundations of the House and Ismā'īl, [saying], 'Our Lord, accept [this] from us. Indeed, You are the Hearing, the Knowing.'" — **Surah Al-Baqarah 2:127**
>
> **اردو ترجمہ:** "اور (وہ وقت بھی یاد کرو) جب ابراہیم (علیہ السلام) اور اسماعیل (علیہ السلام) بیت اللہ کی بنیادیں اٹھا رہے تھے (اور دعا مانگ رہے تھے کہ) **اے ہمارے رب! ہم سے (یہ خدمت) قبول فرما لے، بے شک تو ہی خوب سننے والا، خوب جاننے والا ہے۔**" — **سورۃ البقرۃ ۲:۱۲۷**

**عاجزانہ التجا و دعا (Urdu):**

یا اللہ! یا ارحم الراحمین! یا اکرم الاکرمین! اے ہمارے خالق و مالک، اے بے سہاروں کے سہارے اور اے ٹوٹے دلوں کے ملجا و ماویٰ!

ہم نہایت عاجزی، انکساری، شرمندگی اور شکستہ دلی کے ساتھ تیرے درِ اقدس پر ہاتھ پھیلائے کھڑے ہیں۔ ہماری کوئی اوقات نہیں، ہماری کوئی حیثیت نہیں، نہ ہمارا علم تیرے لائق ہے اور نہ ہماری یہ ٹوٹی پھوٹی محنت تیری عظمت کے شایانِ شان ہے — اگر تیرا فضل و کرم شاملِ حال نہ ہو تو ہم کچھ بھی نہیں۔ یا اللہ! جیسے تو نے سیدنا ابراہیم اور سیدنا اسماعیل علیہما السلام کی اس دعا کو شرفِ قبولیت بخشا تھا، آج اسی سنتِ ابراہیمی کے صدقے، اپنے پیارے حبیب حضرت محمد مصطفیٰ ﷺ کے طفیل، اپنی بے پایاں رحمت سے ہماری اس ناچیز سی کوشش، اس پروجیکٹ اور اس ادنیٰ سی خدمت کو اپنی بارگاہِ عالیہ میں شرفِ قبولیت عطا فرما۔

یا اللہ! اس کام کو ہم سے **قبولِ عامہ، قبولِ تامہ اور قبولِ دائمہ** عطا فرما۔ اسے ہر قسم کے ریا، دکھاوے، عُجب، تکبر، فخر اور نفسانی آمیزش سے پاک رکھ، اور اسے صرف اور صرف اپنی خالص رضا کے لیے خالص بنا دے۔ یا اللہ! ہم سے اس کام کے دوران جو بھی کوتاہیاں، غلطیاں، لغزشیں اور کمی رہ گئی ہوں، تو اپنے عفو و درگزر سے انہیں معاف فرما اور اپنی قدرتِ کاملہ سے انہیں خیر اور نفع سے بدل دے۔

یا اللہ! اس کاوش کو قیامت تک آنے والی پوری امتِ مسلمہ کے لیے علمِ نافع، ہدایت، خیر اور برکت کا ذریعہ بنا دے۔ اسے ہمارے لیے، ہمارے والدین کے لیے، ہمارے اساتذہ، مشائخ، اہلِ خانہ، احباب اور ہر اس شخص کے لیے جس نے اس کام میں ذرہ برابر بھی حصہ لیا یا اس سے فائدہ اٹھایا، **صدقۂ جاریہ، ذخیرۂ آخرت، نجات کا سبب اور تیری رضا و جنت الفردوس میں بلندیِ درجات کا ذریعہ** بنا دے۔ یا اللہ! اس کی وجہ سے ہمیں کبھی مایوسی، تکلیف یا رسوائی نہ دکھا، بلکہ اس کے نور کو دنیا کے کونے کونے تک پہنچا دے اور مرنے کے بعد بھی ہماری قبروں میں اس کی ٹھنڈک اور روشنی پہنچاتا رہ۔

یا اللہ! ہمارے دلوں کو توڑ دے مگر اپنی یاد اور محبت سے جوڑ دے، ہمارے ہاتھوں سے صرف وہی کام لے جو تجھے پسند ہو، اور ہمارا خاتمہ ایمان، عافیت اور تیری مکمل رضا پر فرما۔ یا اللہ! تو ہی سننے والا ہے، تو ہی جاننے والا ہے، تیرے سوا ہمارا کوئی نہیں — پس تو اسے قبول فرما لے، قبول فرما لے، قبول فرما لے!

**آمِین، ثم آمِین، یا رب العالمین، برحمتک یا ارحم الراحمین۔**

**Heartfelt Arabic Supplication:**

*اللَّهُمَّ إِنَّا نَسْأَلُكَ بِذِلَّتِنَا وَعَجْزِنَا وَافْتِقَارِنَا إِلَيْكَ، وَبِاسْمِكَ الْأَعْظَمِ وَرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ، أَنْ تَتَقَبَّلَ مِنَّا هَذَا الْعَمَلَ الْيَسِيرَ قَبُولًا عَامًّا تَامًّا دَائِمًا خَالِصًا لِوَجْهِكَ الْكَرِيمِ. اللَّهُمَّ اجْعَلْهُ عِلْمًا نَافِعًا، وَصَدَقَةً جَارِيَةً، وَذُخْرًا لَنَا وَلِوَالِدَيْنَا وَلِمَشَايِخِنَا وَلِلْمُسْلِمِينَ أَجْمَعِينَ يَوْمَ لَا يَنْفَعُ مَالٌ وَلَا بَنُونَ إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ. اللَّهُمَّ طَهِّرْ نِيَّاتِنَا مِنَ الرِّيَاءِ وَالْعُجْبِ وَالسُّمْعَةِ، وَاغْفِرْ تَقْصِيرَنَا وَزَلَّاتِنَا، وَانْفَعْ بِهِ عِبَادَكَ إِلَى يَوْمِ الدِّينِ، إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ. آمِينَ يَا رَبَّ الْعَالَمِينَ.*

**Humble English Dua:**

*O Allah, Most Merciful of all who show mercy, we stand before You in utter humility, helplessness, and need — fully aware that our knowledge is small, our effort is imperfect, and we have nothing worthy of Your Majesty except Your boundless grace. Just as You accepted the supplication of Prophet Ibrahim and Prophet Ismail (peace be upon them), we beg You, for the sake of Your beloved Messenger ﷺ and Your infinite mercy, to accept this humble work from us with **complete, universal, and everlasting acceptance (Qabool-e-Aama, Taama, and Daima)**.*

*Purify our intentions from every trace of showing off, pride, or self-admiration, and make it purely for Your noble Countenance. Forgive every shortcoming, mistake, and oversight in it. Make it beneficial knowledge, a source of guidance for the Ummah until the Day of Judgment, and an enduring charity (Sadaqah Jariyah), a treasure for the Hereafter, and a means of forgiveness and elevation for us, our parents, our teachers, our elders, our families, and everyone who contributed to or benefited from it. Indeed, You alone are the All-Hearing, the All-Knowing. **Ameen, thumma Ameen, Ya Rabbal Alameen.***
