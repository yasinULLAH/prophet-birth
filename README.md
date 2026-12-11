# 🕌 Prophet Muhammad (صلی اللہ علیہ و سلم) Islamic Hub

**A complete, offline-first Islamic web application built around the life, character and remembrance of Prophet Muhammad ﷺ.**

Single-file app · 4 languages · 100% client-side · installable · works offline

**Created by:** Yasin Ullah — Bannu Software Solutions, Pakistan
**Contact:** WhatsApp 0336-1593533

---

## Table of Contents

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

## 1. Overview

**Prophet Muhammad ﷺ Islamic Hub** is a self-contained Islamic companion app. It brings together devotional, educational and practical tools in one place:

- exact elapsed-time counters for the birth and passing of the Prophet ﷺ,
- a countdown to the next 12 Rabi' al-Awwal (Mawlid) and to the next anniversary of the passing,
- a 24-event Seerah timeline, family and Shamail reference, quiz and bibliography,
- daily prayer timings with 12 calculation methods, two Asr schools, 70 built-in cities, GPS, saved cities, a 30-day timetable and fasting/sunnah times,
- a Qibla compass, distance to the Kaaba and a live map,
- a Hijri calendar, two-way Hijri/Gregorian converter and 12 recurring Islamic dates,
- a digital Tasbih with presets and personal dhikr, 6 Durood, 16 Quran verses with recitation audio, 24 Hadith, 16 Masnoon Duas,
- 99 Names of Allah and 50 Names of the Prophet ﷺ with flashcards,
- bookmarks across every content type, four languages, themes, font scaling, backup/restore and full offline support.

The app is **not** a school system, a mosque management platform or a multi-user service. The root edition has **no login, no user roles and no server**: it is a personal/family devotional app that stores everything on the device it runs on. A separate optional PHP edition (see §14) adds accounts and an admin panel if a server deployment is required.

### Design principles

| Principle | How it is implemented |
|---|---|
| **Offline first** | Every verse, hadith, dua, name and event is embedded in `index.html`. Prayer times and Hijri dates are calculated on the device. A service worker caches the whole shell. |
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
| **Home** | ہوم | Live counters, next Mawlid, next prayer, "on this day", daily Durood, Quran verse of the day, Hadith of the day |
| **Seerah** | سیرت | Timeline · Family & Shamail · Quiz · Sources |
| **Prayer** | نماز و قبلہ | Prayer times · Qibla · Hijri calendar & converter |
| **Dhikr** | اذکار و حدیث | Tasbih & Durood · Quran verses · Hadith · Duas · My personal dhikr |
| **Names** | اسمائے مبارکہ | 99 Names of Allah · 50 Names of the Prophet ﷺ |

**Global controls** (top bar): language pill (UR/EN/AR/ID), theme toggle, bookmarks, settings.
**Modals:** settings, Seerah event detail, bookmarks, flashcards, monthly prayer timetable, add/edit personal dhikr, confirmation.
**Mobile navigation:** five icon buttons with the same five tabs.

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

Four sub-tabs.

#### a) Seerah timeline — 24 events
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
- Tapping a card opens the **event detail modal** with all fields, a bookmark toggle and a share button.
- Bookmarked events show a ★ on the card and in the timeline.

#### b) Family & Shamail — 4 reference panels
1. **Noble lineage & parents** (4 items)
2. **Children** (3 items)
3. **Mothers of the Believers** (2 items)
4. **Prophetic characteristics & daily Sunnahs** (4 items)

Each item is a label/value pair, translated into all four languages. This is a reference view only; nothing is editable or saved.

#### c) Seerah quiz — 18 questions
- Fixed sequence of 18 multiple-choice questions (4 options each) about the Seerah.
- Question, options and explanation appear in the chosen language (Urdu/English/Arabic/Indonesian).
- Answering locks the options, highlights the correct answer, marks a wrong choice, and shows an explanation.
- Progress bar, running score and **best score** are displayed; the best score is saved between sessions.
- At the end: final score, percentage, best score, and **restart**. Reloading resets the current run but keeps the best score.

#### d) Sources & bibliography — 8 works
The Quran, Sahih al-Bukhari, Sahih Muslim, Ash-Shama'il al-Muhammadiyyah, Seerat Ibn Hisham, Ar-Raheeq Al-Makhtum, the four Sunan collections, and Hisn al-Muslim, each with a short description.

---

### 5.3 Prayer & Qibla

Three sub-tabs: **Prayer times**, **Qibla**, **Hijri calendar & converter**.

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
- **Live countdown**: "remaining to <next prayer>: HH:MM:SS", refreshed every second; after Isha it rolls over to tomorrow's Fajr.

**Salah tracker**
- Five toggle buttons (Fajr, Dhuhr, Asr, Maghrib, Isha) for today; each tap marks/unmarks the prayer.
- Progress bar and "completed today: n/5", plus a percentage and date line.
- **Streak badge**: consecutive days on which all five prayers were marked (today counts if complete; otherwise the streak is measured up to yesterday).
- Stored per date, so history accumulates.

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

---

### 5.4 Dhikr, Quran, Hadith & Duas

Five sub-tabs: **Tasbih & Durood**, **Quran verses**, **Hadith**, **Duas**, **My personal dhikr**.

#### a) Digital Tasbih
- Large tappable ring with a circular progress stroke, current count and target (`/ 33`, `/ 100`, or `∞`).
- **8 presets**: Durood, SubhanAllah, Alhamdulillah, Allahu Akbar, Astaghfirullah, Tahlil, Tasbih & Hamd, Hawqala. Each preset carries its Arabic text, meaning and a default target.
- **Target buttons**: 33, 99, 100, 313, ∞ (unlimited).
- **−1** decrements the current count; **ری سیٹ** resets only the current round after confirmation (today's and lifetime totals are preserved).
- **Sound** toggle generates a soft click with the Web Audio API (no audio file); **vibration** toggle uses the device vibrator where supported.
- **Spacebar** counts a dhikr when the Tasbih sub-tab is open and focus is not in a form field.
- Reaching the target completes a **round**: count resets to 0, rounds increment, a success toast appears, and a distinctive tone/vibration plays.
- Statistics: **today's total**, **completed rounds**, **lifetime total**. The "today" figure resets automatically at local midnight; rounds and lifetime persist.

#### b) Durood collection — 6 authentic forms
Durood-e-Ibrahimi, the short Salawat, a concise daily Salawat, Salawat on the Unlettered Prophet, the Salawat for entering a mosque, and the Quranic command (33:56). Each entry shows Arabic, transliteration, translation, source, and three actions:
- **تسبیح میں پڑھیں** loads that Durood's Arabic text into the Tasbih and returns to the top.
- **کاپی** copies the text and source.
- **شیئر** shares it.

#### c) Quran verses — 16 selected verses
Categories: **شانِ رسالت ﷺ** (6), **حفاظت و سکون** (4), **مختصر سورتیں** (6: Al-Fatiha, Al-Asr, Al-Kawthar, Al-Ikhlas, Al-Falaq, An-Nas).
- Search across Arabic, transliteration, translation, reference and titles.
- Each card: title, reference, Arabic, transliteration, translation, **▶/⏸ audio**, **★ bookmark**, **copy**, **share**.
- Audio streams from everyayah.com and needs internet; failure shows a clear toast.

#### d) Hadith library — 24 hadith
Categories: Durood, Faith, Character, Worship, Mercy, Knowledge.
- Search across Arabic, translations and sources.
- Each card: Arabic, translation, explanatory note, source, **★ bookmark**, **copy**, **share**.
- **بے ترتیب حدیث** shows one random hadith with a banner ("Showing a random Hadith") and a **تمام احادیث دکھائیں** button to return to the full filtered list.

#### e) Masnoon Duas — 16 duas
Categories: Daily, Morning & Evening, Travel & Home, Forgiveness & Well-being.
- Search, bookmark, copy and share on every card; Arabic, transliteration, translation and source are all shown.

#### f) My personal dhikr
- **+ نیا ذکر / دعا** opens a form: title (required, ≤120 characters), Arabic text (required, ≤1200), translation/note (optional, ≤1000), Tasbih target (0–10,000; 0 means unlimited).
- Save creates a card; **ترمیم** edits it; **حذف** deletes after confirmation; **کاپی** copies it.
- **تسبیح میں پڑھیں** loads the personal dhikr into the Tasbih with its target and switches to the Tasbih sub-tab.
- Personal dhikr are stored on the device and are included in the backup file. There is no built-in list until you add one.

---

### 5.5 Names of Allah & of the Prophet ﷺ

Two sub-tabs.

#### a) Asma-ul-Husna — 99 names
Each card: number, Arabic, transliteration and meaning. Controls: **★ bookmark** and **copy**. Search matches Arabic, transliteration and meanings. **پسندیدہ** filters to bookmarked names only.

#### b) Names & titles of the Prophet ﷺ — 50 names
Same layout, search, bookmark, copy and favourites filter.

#### c) Flashcards (both lists)
- **فلیش کارڈ** opens a modal with one name at a time, its Arabic, transliteration, meaning in the current language and a second-language meaning.
- **پچھلا / اگلا** step through the list with wrap-around; **بے ترتیب** jumps to a random card; progress shows `n / total`.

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
| **Custom dates** | Birth date, passing date (Gregorian) | Recalculates the Home counters; rejects empty/invalid dates and any birth date on or after the passing date. **ڈیفالٹ تاریخیں** restores 20 Apr 570 / 8 Jun 632. |
| **Backup** | Download backup (JSON) | Downloads the full personal state as a dated JSON file. |
| **Restore** | Choose a backup file | Validates that the file is a JSON object containing recognised keys, replaces the current state, reloads all views and shows a success/error toast. It **replaces**, it does not merge. |
| **Reset all data** | Confirmation dialog | Deletes the saved state and restores factory defaults (settings, Tasbih, bookmarks, custom dhikr, saved cities, salah log, quiz best score). |

---

### 5.7 Global behaviours

- **Bookmarks:** six categories — Quran, Hadith, Dua, Seerah, Allah's names, Prophet's names. The top-bar bookmark button opens a combined list with type badges; the badge shows the total count; **✕** removes an item. The "پسندیدہ" filter for names uses the same bookmark data.
- **Share:** uses the Web Share API when available; otherwise the text is copied to the clipboard with a confirmation toast.
- **Copy:** clipboard API with a legacy fallback; every copy shows a toast.
- **Toasts:** short confirmations/errors in the bottom corner; success, error and neutral styles.
- **Modals:** close with the ✕ button, a backdrop tap, or the Escape key. Body scrolling is locked while a modal is open.
- **Print:** the print stylesheet hides the top bar, bottom navigation, modals, buttons, sub-tabs and search bars, and renders cards without page-breaking. The monthly prayer table has its own print window.
- **Persistence:** every change (settings, counts, bookmarks, log, quiz best score, saved cities, personal dhikr) is saved immediately to the browser.
- **Day rollover:** at local midnight the daily counters, "on this day" content, calendar and daily verse/hadith refresh automatically.
- **Last-known location:** defaults to Makkah until the user picks a city or grants GPS.

---

## 6. Content inventory

| Library | Items | Grouping |
|---|---|---|
| Seerah timeline events | **24** | Before Prophethood / Makkah / Madinah, plus search |
| Family & Shamail panels | **4** (13 items) | Lineage, children, wives, characteristics |
| Seerah quiz | **18** questions | Fixed sequence, 4 options each |
| Sources & bibliography | **8** works | Reference list |
| Quran verses | **16** | 3 categories, 4-language translations, audio |
| Hadith | **24** | 6 categories, Arabic + translations + note + source |
| Masnoon Duas | **16** | 4 categories |
| Durood | **6** | With transliteration, translation, source |
| Tasbih presets | **8** | Each with default target |
| Names of Allah | **99** | With transliteration and 4-language meanings |
| Names of the Prophet ﷺ | **50** | With transliteration and 4-language meanings |
| Built-in cities | **70** | With coordinates, method and school |
| Recurring Islamic dates | **12** | Hijri month/day based |
| UI strings | **213** | Translated into 4 languages |
| Default saved cities | **3** | Makkah, Madinah, Lahore |
| Saved-city capacity | **12** | User-managed |
| Personal dhikr capacity | **100** stored entries | User-created |
| Bookmark categories | **6** | Quran, Hadith, Dua, Seerah, Allah names, Prophet names |

---

## 7. How the modules connect

- **Settings → everything.** Language re-renders every view. Hijri adjustment shifts the banner, calendar, upcoming dates and Mawlid/death-anniversary countdowns. Clock format changes every time display. Theme and font scale apply globally. Custom birth/passing dates drive both Home counters.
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
| `savedCities` | Makkah, Madinah, Lahore | Max 12 | Quick location switch |
| `customDhikr` | `[]` | Max 100 entries | Personal dhikr list |
| `tasbih` | Durood, 100 target | Preset/count/target/totals/sound/vibration/custom text | Tasbih and Home |
| `salahLog` | `{}` | Map of date → prayer keys | Tracker and streak |
| `bookmarks` | Empty arrays | Six arrays | Bookmarks and favourites |
| `quizHighScore` | `0` | 0–18 | Quiz header/result |

---

## 9. Data, storage and privacy

- **Storage:** all personal data lives in the browser's local storage under the key **`prophet_islamic_hub_data`**. It is per browser and per device. There is no server copy and no cloud sync.
- **Included in the backup file:** birth/passing dates, theme, font scale, language, Hijri adjustment, clock format, city and coordinates, calculation method, school, prayer-alert flag, saved cities, personal dhikr, Tasbih state, salah log, all six bookmark lists, quiz best score, and an `exportedAt` timestamp. Legacy keys (`prophetMuhammadBirthDateGregorian`, `prophetMuhammadDeathDateGregorian`, `tasbihCount`, `prayerCalculationMethod`, `userLatitude`, `userLongitude`) are exported and accepted for compatibility with older data files.
- **Import rules:** the file must be a JSON object (not an array) and must contain at least one recognised key. Values are sanitised: coordinates are range-checked, languages/themes/schools are whitelisted, arrays are capped (15 saved cities on import, 12 when saving; 100 personal dhikr), and invalid values fall back to defaults.
- **What never leaves the device:** your bookmarks, counts, prayer log, custom dhikr, saved cities, settings and quiz score. There is no analytics, no telemetry, no advertising SDK.
- **Optional outbound requests:** OpenStreetMap Nominatim for online city search and reverse geocoding, OpenStreetMap tile servers for the map, everyayah.com for Quran audio, and Google Fonts for typography. These reveal the request (including IP) to those providers, as any website request does.
- **Clearing browser data** (or resetting all data in Settings) removes personal state permanently unless a backup file exists. The service-worker cache is separate; clearing site data usually clears it too.

---

## 10. Offline behaviour and network use

| Feature | Offline? | Notes |
|---|---|---|
| All content (Seerah, Quran text, Hadith, Duas, Durood, Names) | ✅ | Embedded in the HTML |
| Prayer times, Sunnah times, fasting times, monthly table | ✅ | Calculated on-device by the bundled Adhan library |
| Qibla bearing and distance | ✅ | Computed from coordinates |
| Hijri date, calendar, converter, upcoming dates | ✅ | Umm al-Qura where supported, tabular fallback |
| Tasbih, personal dhikr, booksmarks, tracker, quiz, backup | ✅ | Local only |
| App shell after first load | ✅ | Service-worker precache |
| Online city search / reverse geocoding | ❌ | Nominatim needs internet |
| Map tiles | ❌ | Leaflet needs internet; compass still works |
| Quran recitation audio | ❌ | Streamed from everyayah.com |
| Google Fonts | ❌ (falls back) | System/Arabic fallback fonts are used |
| Update check | ❌ | Periodic when online |

The bundled file `assets/js/adhan.umd.min.js` is the Adhan prayer-time library and is precached, so prayer calculations never depend on the network.

---

## 11. Installation as an app (PWA) and updates

### Install
Serve the app over **HTTPS or localhost**, open it, then:
- **Android / Chrome / Edge:** menu → *Install app* / *Add to Home screen*.
- **iPhone / iPad (Safari):** Share → *Add to Home Screen*.
- **Desktop Chrome/Edge:** install icon in the address bar.

Installed mode opens standalone (no browser chrome) with the app icon, splash colours and portrait orientation.

### Offline
On first successful load the service worker precaches the app shell (`index.html`, icons, logos, scripts, data JSON, manifest, offline page). Unvisited content is still available because everything is inside `index.html`. If a navigation fails offline, the cached page or `offline.html` is shown with a Retry button.

### Updates
The service worker uses a versioned cache (`pwa-cache-<version>`). When a new build is published:
1. The browser checks for an updated worker (on load, on visibility, and every 30 minutes).
2. The new worker activates, claims clients and deletes old caches.
3. The page reloads at most once per 30 seconds (loop-protected); the first install never reloads.

To publish changes, rebuild and upload all generated files — see §13.

---

## 12. Project structure

```
.
├── index.html                      # The entire primary app: UI, styles, content, logic
├── manifest.json                   # PWA name, icons, colours, start URL, display mode
├── sw.js                           # Auto-generated service worker (precache + offline fallback)
├── offline.html                    # Branded offline page with Retry
├── version.json                    # Build version number and build timestamp
├── assets/
│   ├── icons/                      # favicon, apple-touch, 72–512 px, maskable 192/512
│   ├── images/                     # logo.jpg, logo2.jpg
│   └── js/
│       ├── adhan.umd.min.js        # Prayer-time calculation library (offline)
│       ├── pwa-register.js         # Safe service-worker registration/update logic
│       └── app.js                  # Legacy standalone Qibla/Google-Maps demo script
├── data/
│   └── prophet_islamic_hub_data.json  # Reference copy of earlier saved preferences (precached; not read by the app)
├── php/                            # Optional server edition
│   ├── index.php                   # PHP app: auth, dashboards, admin CRUD, backup/restore
│   ├── hadith.php                  # Hadith browser + JSON endpoint
│   ├── quran.php                   # Quran browser + JSON endpoint
│   ├── db.sql                      # Schema + seed data for MySQL
│   └── sessions/                   # PHP session files (server-side)
├── scripts/                        # Legacy builder variants (HTML-only and PHP)
├── build pwa ... html only.pyw     # Current PWA builder (double-click)
└── docs/                           # Original PDF/DOCX notes
```

`assets/js/app.js` is not part of the primary app (index.html does its own Qibla work with Leaflet and Adhan). It is retained as a legacy reference and is not loaded by `index.html`.

---

## 13. Build and release workflow

The PWA files are generated. After editing `index.html` or content:

1. Make sure a logo exists (the builder searches `assets/images/logo.png|jpg|jpeg`, `assets/icons/icon-512.png`, or a root logo).
2. Double-click **`build pwa make html app offline and installable yasin best working re-run this for updates best for html only.pyw`** (or run it with Python).
3. The builder:
   - regenerates favicon and all PWA icons (72, 96, 128, 144, 152, 192, 384, 512, maskable 192/512),
   - discovers and hashes local files for precaching,
   - rewrites `manifest.json` (keeping the existing name, using the page title as fallback),
   - regenerates `sw.js` with a new cache version,
   - writes `version.json`,
   - injects/updates the manifest, icon and service-worker tags in the HTML pages.
4. Upload the changed files (`index.html`, `sw.js`, `manifest.json`, `version.json`, icons, `offline.html`) to the host.
5. Users receive the update through the service-worker lifecycle described in §11.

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
- **Installable PWA:** Chromium browsers on desktop/Android, Safari on iOS/iPadOS 16.4+.
- **Required browser APIs:** local storage, `Intl` with Islamic calendar (fallback arithmetic exists), CSS custom properties, service workers for offline, Web Audio for Tasbih clicks, geolocation and device orientation (optional, permission-based), Web Share (optional).
- **iOS notes:** live compass needs an explicit permission tap; installation is via Safari's Share menu; background vibration is not available.
- **Older browsers:** the app still opens, but offline caching, installation, share sheet and compass may not work.

---

## 16. Accuracy, limits and responsible use

- **Prayer times are calculated, not observed.** They depend on the chosen method, Asr school, coordinates and the device clock. Always confirm with your local mosque or trusted calendar for congregational times, especially in high latitudes.
- **Hijri dates are arithmetic/Umm al-Qura approximations.** Local moon sighting can differ by a day; use the ±2 adjustment. The app is not an official moon-sighting authority.
- **Content is a curated selection, not an encyclopaedia.** 24 hadith, 16 duas, 16 verses, 24 Seerah events and 18 quiz questions are included. References are shown so readers can verify in the original sources.
- **Translations and meanings** are presented for understanding; for rulings and worship details, consult qualified scholars.
- **The quiz is educational**, not an assessment or certification.
- **No push notifications.** The prayer alert works only while the app is open; closing the browser stops it.
- **Quran audio** is streamed from a third-party CDN and is unavailable offline unless the browser has cached it.
- **Not a multi-user system.** Anyone with access to the same browser profile sees the same data. Use separate browser profiles/devices for separate people, and do not treat the app as private if the device is shared.
- **No licence file is included.** Copyright remains with the author; contact him for redistribution or commercial use.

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

---

## 18. Developer FAQ

**Q: Where is the app's data?**
A: All content is in `index.html` (the `SEERAH_EVENTS`, `HADITHS`, `DUAS`, `DUROOD_LIST`, `TASBIH_PRESETS`, `ASMA_UL_HUSNA`, `PROPHET_NAMES`, `QURAN_VERSES`, `QUIZ_QUESTIONS`, `SOURCES_LIST`, `BUILTIN_CITIES`, `ISLAMIC_YEAR_EVENTS` arrays and the `I18N` object). Personal state is in local storage.

**Q: How do I add a hadith, dua, verse, name or event?**
A: Add an object to the matching array following the existing shape, include `id`, category, Arabic, translations and source, then rebuild the PWA files. IDs must be unique.

**Q: How do I add a language?**
A: Add a new language block to `I18N`, add the code to `LANG_ORDER`, and add that language's fields to every content item (the code falls back to English/Urdu where a field is missing). RTL is enabled automatically for `ur` and `ar` — extend that check for other RTL languages.

**Q: How is the daily verse/hadith chosen?**
A: By day-of-year modulo the library length, so the same day shows the same item and it rotates through the collection predictably.

**Q: Why does the app not use a framework?**
A: To remain a single portable file that works offline with no build step and minimal maintenance.

**Q: How are prayer times computed?**
A: The bundled Adhan library with the selected calculation method and Asr school, for the saved coordinates, recalculated on each render. Sunnah times come from Adhan's `SunnahTimes`.

**Q: How is the Hijri date computed?**
A: `Intl.DateTimeFormat` with the `islamic-umalqura` calendar for years 1938–2075, with an arithmetic (tabular) fallback outside that range; the user adjustment is applied first.

**Q: Can I embed this in another site?**
A: It is designed as a standalone app. Embedding would require reworking the service worker scope and storage key to avoid collisions.

**Q: Is data synced between devices?**
A: No. Use the backup file to move data manually.

**Q: Does it work without a build?**
A: Yes. The build only regenerates PWA metadata/icons/service worker. You can edit `index.html` and reload.

---

## 19. Credits, licence and contact

**App concept, content curation and development:** Yasin Ullah — Bannu Software Solutions, Pakistan.
**Contact:** WhatsApp **0336-1593533**

**Libraries and services:** Adhan (prayer times, bundled), Leaflet + OpenStreetMap (map), OpenStreetMap Nominatim (city search), Google Fonts (Amiri, Noto Naskh Arabic, Inter), everyayah.com (Quran recitation audio), Bootstrap 5 (PHP edition only).

**Acknowledgements:** the classical Seerah, Hadith and Dua sources listed in the app's bibliography.

**Licence:** no open-source licence is bundled. All rights reserved by the author unless a separate written agreement states otherwise. Contact the author before redistributing, rebranding or selling the app.

---

## 20. اردو میں مکمل رہنمائی

> یہ حصہ پوری ایپ کی مکمل اردو رہنمائی ہے۔ انگریزی حصے کے ساتھ ساتھ اسے بھی پڑھا جا سکتا ہے۔

### 20.1 تعارف

**سیدنا محمد ﷺ اسلامی مرکز** ایک مکمل، خودمختار اور آف لائن چلنے والی اسلامی ویب ایپلیکیشن ہے۔ اس کا مرکز حضرت محمد ﷺ کی ذاتِ مبارکہ، آپ کی سیرت، ذکر و اذکار، قرآنی آیات، احادیث، دعائیں، اسمائے حسنیٰ، اوقاتِ نماز، قبلہ، ہجری کیلنڈر اور سیرت کوئز ہیں۔

یہ ایپ کسی اسکول، مدرسے یا ادارے کا انتظامی نظام نہیں ہے۔ اس کے بنیادی ورژن میں **نہ کوئی اکاؤنٹ ہے، نہ صارف کے اختیارات (Roles)، اور نہ کوئی سرور**۔ یہ ایک ذاتی اور خاندانی عبادت و معلوماتی ایپ ہے جو جس ڈیوائس پر چلائی جائے، اس پر ہی اپنی ترتیبات محفوظ رکھتی ہے۔ اگر کسی ادارے کو مرکزی نظام، اکاؤنٹس اور ایڈمن پینل درکار ہو تو `php/` والا الگ ورژن موجود ہے (تفصیل 20.14 میں)۔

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
| **ہوم** | ہجری/عیسوی تاریخ، اگلا اسلامی دن، ولادت کا شمار، اگلی عید میلاد، وصال کا شمار، اگلی نماز، آج کا واقعہ، آج کا درود، آج کی آیت، آج کی حدیث |
| **سیرت** | سیرت ٹائم لائن، اہلِ بیت و شمائل، سیرت کوئز، ماخذ و کتابیات |
| **نماز و قبلہ** | اوقاتِ نماز، قبلہ نما، ہجری کیلنڈر و کنورٹر |
| **اذکار و حدیث** | تسبیح و درود، قرآنی آیات، احادیث، مسنون دعائیں، میری ذاتی دعائیں |
| **اسمائے مبارکہ** | اسمائے حسنیٰ (99)، اسمائے نبی ﷺ (50) |

اوپر کی پٹی میں زبان (UR/EN/AR/ID)، تھیم، بک مارکس اور ترتیبات کے بٹن ہیں۔ موبائل پر نیچے پانچ آئیکن والی پٹی ہے۔

### 20.6 ہوم صفحہ

- **تاریخ پٹی:** ہجری تاریخ (اُم القریٰ کی بنیاد پر، آپ کی ±2 دن ایڈجسٹمنٹ کے ساتھ) اور عیسوی تاریخ، ہفتے کا دن، منتخب زبان میں۔ ایک چپ اگلے اسلامی دن اور باقی دن دکھاتی ہے۔
- **ولادت کا شمار:** 12 ربیع الاول / 20 اپریل 570ء سے گزرا ہوا وقت سال، مہینے، دن، گھنٹے، منٹ، سیکنڈ میں، مسلسل چلتا رہتا ہے۔ نیچے کل دن، کل ماہ اور قمری سال بھی دکھائے جاتے ہیں۔ شیئر کا بٹن خلاصہ بھیجتا ہے۔
- **اگلی عید میلاد النبی ﷺ:** اگلے 12 ربیع الاول تک ماہ، دن، گھنٹے، منٹ، سیکنڈ کا کاؤنٹ ڈاؤن، ساتھ ہجری اور عیسوی تاریخ۔ 12 ربیع الاول کو مبارکباد کا پیغام آ جاتا ہے۔
- **وصال کا شمار:** 12 ربیع الاول 11 ہجری / 8 جون 632ء سے گزرا وقت۔ **"اگلی تاریخ"** دبانے پر وفات کی اگلی ہجری تاریخ (12 ربیع الاول) تک کا کاؤنٹ ڈاؤن کھلتا ہے۔
- **اگلی نماز:** شہر، اگلی نماز کا نام، وقت اور باقی وقت (`گھنٹہ:منٹ:سیکنڈ`)۔ ہر سیکنڈ تازہ ہوتا ہے۔ **سب دیکھیں** نماز کے صفحے پر لے جاتا ہے۔
- **آج سیرت اور تاریخِ اسلام میں:** آج کی ہجری تاریخ سے میل کھانے والا واقعہ دکھاتا ہے۔ اگر آج کوئی واقعہ نہ ہو تو اگلا قریبی اسلامی دن اور باقی دن دکھاتا ہے۔
- **آج کا درود شریف:** درودِ ابراہیمی اور آج کی کل گنتی۔ **درود پڑھا (+1)** تسبیح کی گنتی بڑھاتا ہے۔ **مکمل تسبیح کھولیں** تسبیح کے صفحے پر لے جاتا ہے۔
- **آج کی قرآنی آیت:** ہر دن ایک آیت (16 آیات میں سے، دن کے حساب سے)، عربی، تلفظ، ترجمہ، حوالہ۔ **▶/⏸** تلاوت چلاتا ہے (انٹرنیٹ ضروری)، **★** محفوظ کرتا ہے، شیئر اور مکمل فہرست کے بٹن موجود ہیں۔
- **آج کی حدیثِ مبارکہ:** ہر دن ایک حدیث، عربی، ترجمہ، مختصر وضاحت اور ماخذ۔ محفوظ کرنے، شیئر کرنے اور تمام احادیث کھولنے کے بٹن۔

### 20.7 سیرت

- **ٹائم لائن:** 24 اہم واقعات — قبل از نبوت، مکی دور اور مدنی دور۔ ہر واقعے کا عنوان چار زبانوں میں، ہجری اور عیسوی تاریخ، مقام، تفصیل، سبق (جہاں موجود ہو) اور ماخذ۔ تلاش تمام زبانوں کے متن، تاریخ اور مقام پر کام کرتی ہے۔ دور کے فلٹر بٹن الگ کرتے ہیں۔ کسی کارڈ پر ٹیپ کرنے سے تفصیلی ونڈو کھلتی ہے، جہاں سے محفوظ (★) اور شیئر کیا جا سکتا ہے۔
- **اہلِ بیت و شمائل:** چار حصے — نسبِ مبارک و والدین، اولادِ اطہار، امہات المؤمنین، شمائلِ نبوی اور روزمرہ سنتیں۔ یہ معلوماتی حصہ ہے، اس میں تبدیلی محفوظ نہیں ہوتی۔
- **سیرت کوئز:** 18 سوال، ہر ایک کے چار جواب۔ جواب دینے پر صحیح جواب نمایاں، غلط جواب نشان زد اور وضاحت ظاہر ہوتی ہے۔ سکور، بہترین سکور اور پیش رفت دکھائی جاتی ہے؛ بہترین سکور محفوظ رہتا ہے۔ آخر میں نتیجہ اور دوبارہ کھیلنے کا بٹن۔
- **ماخذ و کتابیات:** قرآن کریم، صحیح بخاری، صحیح مسلم، شمائل محمدیہ، سیرت ابن ہشام، الرحيق المختوم، سنن کی کتابیں اور حصن المسلم، ہر ایک کے مختصر تعارف کے ساتھ۔

### 20.8 نماز و قبلہ

**اوقاتِ نماز**
- **شہر کی تلاش:** 70 بلٹ اِن شہروں سے فوری تجاویز۔ کسی شہر کے انتخاب پر اس کا طریقہ حساب اور عصر کا مسلک بھی خودبخود لگ جاتا ہے۔ **تلاش** پہلے بلٹ اِن فہرست دیکھتی ہے، پھر انٹرنیٹ سے کوئی بھی شہر ڈھونڈتی ہے (8 سیکنڈ کی حد)۔ **میرا مقام** GPS کی اجازت مانگ کر مقام لیتا ہے اور شہر کا نام حاصل کرتا ہے۔
- **شہر محفوظ:** موجودہ شہر کو چپ کے طور پر محفوظ کرتا ہے۔ شروع میں مکہ، مدینہ اور لاہور محفوظ ہیں؛ زیادہ سے زیادہ 12 شہر۔ چپ پر ٹیپ سے شہر بدلیں، **×** سے ہٹائیں۔
- **طریقہ حساب:** 12 طریقے — کراچی، مسلم ورلڈ لیگ، اُم القریٰ، ISNA، مصری، دبئی، کویت، قطر، سنگاپور، تہران، دیانت (ترکی)، موون سائٹنگ کمیٹی۔
- **عصر کا مسلک:** حنفی یا شافعی/جمہور۔
- **آج کے اوقات:** فجر، طلوعِ آفتاب، ظہر، عصر، مغرب، عشاء؛ موجودہ نماز نمایاں۔ ساتھ **سحری** (فجر تک) اور **افطار** (مغرب) اور **نصف شب** و **آخری تہائی** (تہجد)۔
- **🔔 نماز الرٹ:** آن ہونے پر، ایپ کھلی ہونے کی صورت میں نماز کے وقت کے تقریباً 5 سیکنڈ کے اندر نرم آواز اور پیغام دیتا ہے (ایک نماز کے لیے ایک بار روزانہ)۔ یہ صرف ایپ کے کھلے ہونے پر کام کرتا ہے؛ کوئی پس منظر (Background) نوٹیفکیشن نہیں۔
- **ماہانہ جدول:** آج سے 30 دن کا جدول — عیسوی تاریخ، ہجری تاریخ اور چھ اوقات، آج کی سطر نمایاں۔ **پرنٹ / PDF** پرنٹ کے لیے الگ صفحہ کھولتا ہے۔
- **باقی وقت:** "باقی وقت برائے [نماز]: گھنٹہ:منٹ:سیکنڈ"؛ عشاء کے بعد اگلے دن فجر کا شمار۔ شیئر سے اوقات بھیجے جا سکتے ہیں۔
- **روزانہ نماز ٹریکر:** پانچ نمازوں کے بٹن؛ ٹیپ کرنے پر نشان لگتا/ہٹتا ہے۔ پیش رفت کی پٹی، آج کی فیصد اور **مسلسل دن** کا بیج (جب پانچوں نمازیں مکمل ہوں)۔ تاریخ کے حساب سے محفوظ رہتا ہے۔

**قبلہ**
- قبلہ کا زاویہ (ڈگری اور سمت) اور خانہ کعبہ سے فاصلہ (کلومیٹر)۔
- کمپاس ڈائل؛ سینسر نہ ہو تو شمال سے جامد سمت۔ **لائیو کمپاس** موبائل کے سینسر کی اجازت لے کر سوئی کو زندہ گھماتا ہے (آئی فون پر اجازت کا بٹن دبانا ضروری)۔
- **نقشہ:** لیفلیٹ کا نقشہ، آپ کا مقام، کعبہ اور دونوں کے درمیان سیدھی لائن۔ نقشے کی ٹائلیں انٹرنیٹ سے آتی ہیں؛ زاویہ اور فاصلہ آف لائن بھی درست رہتے ہیں۔ **مقام اپڈیٹ** سے GPS دوبارہ چلتا ہے۔

**ہجری کیلنڈر و کنورٹر**
- مہینے کا گرڈ، ہجری دن کے ساتھ چھوٹی عیسوی تاریخ، آج کا دن نمایاں، اسلامی واقعات والے دنوں پر نقطہ۔ پچھلا/اگلا مہینہ اور **آج**۔
- **کسی دن پر کلک** کرنے سے اس کی مکمل ہجری و عیسوی تاریخ اور واقعہ دکھتا ہے، اور دونوں کنورٹر فارم اسی تاریخ سے بھر جاتے ہیں۔
- **عیسوی سے ہجری** اور **ہجری سے عیسوی** دونوں طرف تبدیل؛ غلط تاریخ پر پیغام۔
- **آنے والے اہم اسلامی ایام:** اگلے چھ دن، ہجری و عیسوی تاریخ اور باقی دنوں کے ساتھ۔
- بارہ مستقل اسلامی تاریخیں: نیا اسلامی سال، عاشورہ، میلاد النبی ﷺ، معراج، شبِ براءت، رمضان کا آغاز، بدر، فتح مکہ، لیلۃ القدر، عید الفطر، یومِ عرفہ، عید الاضحیٰ۔

### 20.9 اذکار، قرآن، حدیث اور دعائیں

**ڈیجیٹل تسبیح**
- بڑا دائرہ، گھومتی پیش رفت، موجودہ گنتی اور ہدف (`/ 33`، `/ 100` یا `∞`)۔
- **آٹھ تسبیحیں (presets):** درود، سبحان اللہ، الحمد للہ، اللہ اکبر، استغفر اللہ، تہلیل، تسبیح و حمد، حوقلہ — ہر ایک کے ساتھ عربی متن، مطلب اور ڈیفالٹ ہدف۔
- ہدف کے بٹن: 33، 99، 100، 313، ∞۔ **−1** گنتی کم کرتا ہے؛ **ری سیٹ** صرف موجودہ چکر صفر کرتا ہے (آج کا اور مجموعی شمار محفوظ)۔
- **آواز** اور **وائبریشن** کے الگ الگ بٹن۔ تسبیح کے صفحے پر **Spacebar** بھی گنتی بڑھاتا ہے۔
- ہدف پورا ہونے پر چکر مکمل: گنتی صفر، چکر +1، مبارکباد کا پیغام اور خاص آواز/وائبریشن۔
- اعداد: **آج کا کل**، **چکر مکمل**، **مجموعی اذکار**۔ "آج کا" رات بارہ بجے خود صفر ہو جاتا ہے؛ باقی محفوظ رہتے ہیں۔

**درود و صلوٰۃ شریف (6)**
درودِ ابراہیمی، مختصر درود، روزانہ کا مختصر درود، نبیِ اُمّی پر درود، مسجد میں داخلے کا درود، اور قرآنی حکمِ درود (الاحزاب 56)۔ ہر ایک پر عربی، تلفظ، ترجمہ، ماخذ؛ اور تین بٹن: **تسبیح میں پڑھیں**، **کاپی**، **شیئر**۔

**قرآنی آیات (16)**
تین گروہ: شانِ رسالت ﷺ (6)، حفاظت و سکون (4)، مختصر سورتیں (6 — فاتحہ، عصر، کوثر، اخلاص، فلق، ناس)۔ تلاش، ہر آیت کے ساتھ عربی، تلفظ، ترجمہ، حوالہ، تلاوت (▶/⏸)، محفوظ (★)، کاپی اور شیئر۔ تلاوت انٹرنیٹ سے چلتی ہے۔

**احادیث (24)**
گروہ: درود، ایمان، اخلاق، عبادت، رحمت، علم۔ تلاش، عربی، ترجمہ، وضاحت، ماخذ، محفوظ، کاپی، شیئر۔ **بے ترتیب حدیث** ایک حدیث دکھاتا ہے اور **تمام احادیث دکھائیں** سے پوری فہرست واپس آ جاتی ہے۔

**مسنون دعائیں (16)**
گروہ: روزمرہ، صبح و شام، سفر و گھر، استغفار و عافیت۔ ہر دعا کے ساتھ عربی، تلفظ، ترجمہ، ماخذ، محفوظ، کاپی اور شیئر۔

**میری ذاتی دعائیں**
**+ نیا ذکر / دعا** سے فارم کھلیں: عنوان (لازمی، 120 حروف تک)، عربی متن (لازمی، 1200 تک)، ترجمہ یا نوٹ (اختیاری، 1000 تک)، تسبیح کا ہدف (0 سے 10,000؛ 0 کا مطلب لامحدود)۔ محفوظ کرنے پر کارڈ بن جاتا ہے؛ **ترمیم**، **حذف** (تصدیق کے بعد)، **کاپی** اور **تسبیح میں پڑھیں** موجود ہیں۔ ذاتی دعائیں ڈیوائس پر محفوظ اور بیک اپ میں شامل ہوتی ہیں۔ شروع میں یہ فہرست خالی ہوتی ہے۔

### 20.10 اسمائے مبارکہ

- **اسمائے حسنیٰ (99):** ہر کارڈ پر نمبر، عربی، تلفظ اور مطلب۔ **★** محفوظ کرنے اور **⎘** کاپی کرنے کے بٹن۔ تلاش عربی، تلفظ اور معانی پر۔ **پسندیدہ** صرف محفوظ نام دکھاتا ہے۔
- **اسمائے نبی ﷺ (50):** وہی ترتیب، تلاش، محفوظ، کاپی اور پسندیدہ فلٹر۔
- **فلیش کارڈ:** ایک وقت میں ایک نام، عربی، تلفظ، موجودہ زبان میں مطلب اور دوسری زبان میں مطلب۔ **پچھلا / اگلا / بے ترتیب** اور پیش رفت۔

### 20.11 ترتیبات اور ڈیٹا

| ترتیب | اختیارات | اثر |
|---|---|---|
| زبان | اردو، انگریزی، عربی، انڈونیشی | پوری ایپ اور مواد کی زبان؛ اردو/عربی کے لیے دائیں سے بائیں؛ محفوظ رہتی ہے |
| تھیم | روشنی، تاریک، سسٹم | فوراً لاگو؛ سسٹم ڈیوائس کی ترتیب پر چلتا ہے |
| فونٹ سائز | A− / A+ (8% قدم)، ڈیفالٹ 100% | پورا انٹرفیس چھوٹا/بڑا؛ 84% سے 132% کے درمیان |
| ہجری ایڈجسٹمنٹ | −2 سے +2 | رویتِ ہلال کے فرق کے مطابق تاریخ؛ پٹی، کیلنڈر، آنے والے دن اور میلاد پر اثر |
| وقت کا فارمیٹ | 12h / 24h | تمام اوقات اور کاؤنٹ ڈاؤن |
| تاریخیں | ولادت اور وصال (عیسوی) | ہوم کے شمار دوبارہ حساب؛ غلط یا الٹی تاریخیں مسترد؛ **ڈیفالٹ تاریخیں** اصل تاریخیں واپس |
| بیک اپ | JSON فائل ڈاؤن لوڈ | پوری ذاتی حالت ایک فائل میں |
| بحال کریں | بیک اپ فائل منتخب | درست فائل ہونے کی جانچ کے بعد حالت بدلتی ہے (ضم نہیں ہوتی)؛ کامیابی/ناکامی کا پیغام |
| تمام ڈیٹا صاف کریں | تصدیق | ترتیبات، تسبیح، بک مارکس، ذاتی دعائیں، محفوظ شہر، نماز لاگ اور کوئز کا بہترین سکور — سب ڈیفالٹ |

### 20.12 عالمی سلوک

- **بک مارکس:** چھ قسمیں — قرآن، حدیث، دعا، سیرت، اسمائے اللہ، اسمائے نبی ﷺ۔ اوپر کے بٹن سے مشترکہ فہرست، بیج پر کل تعداد، **✕** سے ہٹانا۔ ناموں کا "پسندیدہ" فلٹر اسی ڈیٹا پر چلتا ہے۔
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
| سیرت کے واقعات | 24 |
| اہلِ بیت و شمائل کے حصے | 4 (13 معلومات) |
| سیرت کوئز | 18 سوال |
| ماخذ و کتابیات | 8 |
| قرآنی آیات | 16 |
| احادیث | 24 |
| مسنون دعائیں | 16 |
| درود | 6 |
| تسبیح کے presets | 8 |
| اسمائے حسنیٰ | 99 |
| اسمائے نبی ﷺ | 50 |
| بلٹ اِن شہر | 70 |
| اسلامی تاریخیں | 12 |
| انٹرفیس کے متن | 213 (چار زبانوں میں) |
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

- **آف لائن:** تمام مواد، نماز کے اوقات، سحری/افطار، نصف شب و تہجد، قبلہ کا زاویہ و فاصلہ، ہجری تاریخ، کیلنڈر، کنورٹر، تسبیح، ذاتی دعائیں، بک مارکس، نماز ٹریکر، کوئز، بیک اپ — سب آف لائن۔ ایک بار کھلنے کے بعد ایپ کا ڈھانچہ بھی محفوظ ہو جاتا ہے۔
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

- نماز کے اوقات **حساب شدہ** ہیں، مشاہدہ شدہ نہیں؛ طریقہ، مسلک، مقام اور ڈیوائس کے وقت پر منحصر ہیں۔ جماعت کے اوقات کے لیے اپنی مسجد یا مستند کیلنڈر سے تصدیق کریں۔
- ہجری تاریخ اُم القریٰ/حسابی ہے؛ مقامی رویت ایک دن آگے پیچھے ہو سکتی ہے — ایڈجسٹمنٹ استعمال کریں۔ ایپ سرکاری رویتِ ہلال کا ذریعہ نہیں۔
- مواد منتخب ہے، ہر چیز کا انسائیکلوپیڈیا نہیں؛ حوالے دیے گئے ہیں تاکہ اصل کتابوں میں تصدیق کی جا سکے۔
- ترجمے سمجھنے کے لیے ہیں؛ احکام اور عبادات کی تفصیل کے لیے علماء سے رجوع کریں۔
- کوئز تعلیمی ہے، کوئی سند یا امتحان نہیں۔
- **کوئی پش نوٹیفکیشن نہیں**؛ نماز الرٹ صرف ایپ کھلی ہونے پر۔
- قرآنی تلاوت تیسرے فریق کے سرور سے چلتی ہے، آف لائن نہیں (جب تک براؤزر نے محفوظ نہ کر لیا ہو)۔
- یہ کثیر صارف نظام نہیں؛ ایک براؤزر پروفائل کا ڈیٹا سب کے لیے ایک ہی ہے۔ مشترکہ ڈیوائس پر رازداری کا خیال رکھیں۔
- **لائسنس:** کوئی اوپن سورس لائسنس شامل نہیں؛ حقوق مصنف کے پاس ہیں۔ دوبارہ تقسیم، نئی برانڈنگ یا فروخت سے پہلے مصنف سے رابطہ کریں۔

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

### 20.19 رابطہ

**یاسین اللہ** — بنوں سافٹ ویئر سلوشنز، پاکستان
واٹس ایپ: **0336-1593533**

---

<div align="center">

**سیدنا محمد ﷺ اسلامی مرکز** — سیرت، ذکر، قرآن، حدیث اور عبادت ایک جگہ
*For the love of the Prophet ﷺ — built to be beneficial, private and available everywhere.*

</div>
