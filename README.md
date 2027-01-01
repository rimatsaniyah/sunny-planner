# Sunny Planner 2027 (`@bysunny`)

Interactive 2027 aesthetic planner web app inspired by the @bysunny Landscape and Portrait PDF editions. It is responsive across mobile and desktop, available in Indonesian and English, and saves everything offline in the browser with `localStorage`.

Plain HTML, CSS and JavaScript: no build step, no dependencies, no account, no server.

**[Open the planner](https://rimatsaniyah.github.io/sunny-planner/)**

<img src="docs/screenshots/cover.webp" alt="Cover of the planner in the Landscape Edition">

## Contents

- [Quick start](#quick-start)
- [Two editions](#two-editions)
- [On a phone](#on-a-phone)
- [Planning pages](#planning-pages)
- [Tracking pages](#tracking-pages)
- [Books, movies and music](#books-movies-and-music)
- [Notes](#notes)
- [Language and settings](#language-and-settings)
- [Run it locally](#run-it-locally)
- [Deploy](#deploy)
- [How your data is stored](#how-your-data-is-stored)
- [Project structure](#project-structure)
- [Design attribution](#design-attribution)

The screenshots use made-up sample data. A new planner starts empty.

## Quick start

1. Open the planner and tap **Open planner** on the cover.
2. Choose a page from the Main Menu, the tabs, or **Pages** on a phone.
3. Tap any line and type. Everything is saved automatically in your browser.
4. Now and then, use **Settings > Export backup** to keep a copy.

A guided tour points at the real buttons one by one. It is offered on the first visit, and **How to use** on the cover starts it again.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/menu.webp" alt="Main Menu"></td>
<td width="50%"><img src="docs/screenshots/favorites.webp" alt="Favorites"></td>
</tr>
<tr>
<td align="center">Main Menu</td>
<td align="center">Favorites</td>
</tr>
</table>

| Button | What it does |
| --- | --- |
| Cover | Goes back to the front cover from any page |
| View | On phones, chooses Auto, Portrait or Landscape. Wider screens show the choices in the toolbar |
| Favorite | Stars the open page, so it appears under the Favorites tab |
| Profile | Your name, photo and a short text |
| Settings | Language, tour, edition, text size, currency, backup and reset |

## Two editions

Both editions show the same data, so you can switch at any time without losing anything.

- **Landscape Edition**: colored frames, page tabs on the left, `JAN`-`DEC` tabs on the right and wide multi-column spreads.
- **Portrait Edition**: spiral rings, side tabs and sticker headings on a dotted desk.
- **Auto**: picks Landscape on screens 1024px and wider, Portrait below that.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/month.webp" alt="Landscape Edition"></td>
<td width="50%"><img src="docs/screenshots/portrait-month.webp" alt="Portrait Edition"></td>
</tr>
<tr>
<td align="center">Landscape Edition</td>
<td align="center">Portrait Edition</td>
</tr>
</table>

## On a phone

Every page becomes a single column. A bottom bar holds the Main Menu, scrollable month tabs and **Pages**, a list of every page with icons.

<table>
<tr>
<td width="25%"><img src="docs/screenshots/phone-cover.webp" alt="Cover"></td>
<td width="25%"><img src="docs/screenshots/phone-pages.webp" alt="All pages"></td>
<td width="25%"><img src="docs/screenshots/phone-view.webp" alt="View"></td>
<td width="25%"><img src="docs/screenshots/phone-tour.webp" alt="Guided tour"></td>
</tr>
<tr>
<td align="center">Cover</td>
<td align="center">All pages</td>
<td align="center">View</td>
<td align="center">Guided tour</td>
</tr>
</table>

<table>
<tr>
<td width="25%"><img src="docs/screenshots/phone-month.webp" alt="Monthly Calendar"></td>
<td width="25%"><img src="docs/screenshots/phone-todo.webp" alt="To-Do List"></td>
<td width="25%"><img src="docs/screenshots/phone-habits.webp" alt="Habit Tracker"></td>
<td width="25%"><img src="docs/screenshots/phone-finances.webp" alt="Monthly Finances"></td>
</tr>
<tr>
<td align="center">Monthly Calendar</td>
<td align="center">To-Do List</td>
<td align="center">Habit Tracker</td>
<td align="center">Monthly Finances</td>
</tr>
</table>

## Planning pages

### Year and Monthly Calendar

The Year Calendar shows all of 2027, with a dot on days that hold something. Click a date in either calendar to add events, with an optional time, and notes for that day. Each month also has its own Notes, To Do, Goals and Overview.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/year.webp" alt="Year Calendar"></td>
<td width="50%"><img src="docs/screenshots/month.webp" alt="Monthly Calendar"></td>
</tr>
<tr>
<td align="center">Year Calendar</td>
<td align="center">Monthly Calendar</td>
</tr>
</table>

### To-Do List and Daily Routine

- **To-Do List!**: add, edit, complete and delete tasks, give them a priority, and filter by state or priority. The **+** button stays in reach while you scroll.
- **Daily Routine!**: a 01:00-24:00 schedule with that day's calendar events, day selector, water tracker, mood, daily goal, affirmation, lists to do, buy, contact and sort, and thoughts.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/todo.webp" alt="To-Do List!"></td>
<td width="50%"><img src="docs/screenshots/daily.webp" alt="Daily Routine!"></td>
</tr>
<tr>
<td align="center">To-Do List!</td>
<td align="center">Daily Routine!</td>
</tr>
</table>

### Weekly Checklist and Shopping Stuff

- **Weekly Checklist**: as many weeks as you need, each with Notes, Sunday-Saturday checklists and Goals.
- **Shopping Stuff!**: wishlists with prices, a `TOTAL` per list and an overall total.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/weekly.webp" alt="Weekly Checklist"></td>
<td width="50%"><img src="docs/screenshots/shopping.webp" alt="Shopping Stuff!"></td>
</tr>
<tr>
<td align="center">Weekly Checklist</td>
<td align="center">Shopping Stuff!</td>
</tr>
</table>

### Monthly Finances and Year Overview

- **Monthly Finances**: income, priorities, fixed and additional expenses, savings and debt. Totals and `TOTAL BUDGET - TOTAL SPENT` are calculated as you type.
- **Year Overview**: 12 color-coded month cards with goals, highlights and notes.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/finances.webp" alt="Monthly Finances"></td>
<td width="50%"><img src="docs/screenshots/overview.webp" alt="Year Overview"></td>
</tr>
<tr>
<td align="center">Monthly Finances</td>
<td align="center">Year Overview</td>
</tr>
</table>

## Tracking pages

- **Habit Tracker**: the same habits by week or by month, with totals and notes.
- **Daily Tracker**: one thing tracked over 31 days x 12 months, with totals and notes.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/habits.webp" alt="Habit Tracker"></td>
<td width="50%"><img src="docs/screenshots/tracker.webp" alt="Daily Tracker"></td>
</tr>
<tr>
<td align="center">Habit Tracker</td>
<td align="center">Daily Tracker</td>
</tr>
</table>

- **Challenge!**: an editable title and a grid of tiles to color in. Add or remove tiles five at a time.
- **Explore Something New!**: new things to try, with when and done.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/challenge.webp" alt="Challenge!"></td>
<td width="50%"><img src="docs/screenshots/explore.webp" alt="Explore Something New!"></td>
</tr>
<tr>
<td align="center">Challenge!</td>
<td align="center">Explore Something New!</td>
</tr>
</table>

- **Gratitude Log**: what you are grateful for today and looking forward to tomorrow, for every day of the year.

<img src="docs/screenshots/gratitude.webp" alt="Gratitude Log">

## Books, movies and music

- **Book Tracker**: a bookshelf whose spines fill in as you read: pale for to read, half for reading, full when finished.
- **Book Review**: the same books with cover, category, pages, star rating and review notes.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/books.webp" alt="Book Tracker"></td>
<td width="50%"><img src="docs/screenshots/reviews.webp" alt="Book Review"></td>
</tr>
<tr>
<td align="center">Book Tracker</td>
<td align="center">Book Review</td>
</tr>
</table>

- **Movie Tracker**: poster, stars, date watched and notes.
- **Favorite Cast**: photo cards with category labels you can edit.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/movies.webp" alt="Movie Tracker"></td>
<td width="50%"><img src="docs/screenshots/cast.webp" alt="Favorite Cast"></td>
</tr>
<tr>
<td align="center">Movie Tracker</td>
<td align="center">Favorite Cast</td>
</tr>
</table>

- **Playlist!**: covers, titles, artists and links. YouTube and Spotify links play in the card; other links open in a new tab.

<img src="docs/screenshots/playlist.webp" alt="Playlist!">

Pictures can be uploaded from your device, or read from a web address or the `assets/` folder.

## Notes

- **Notes!** and **Blank Page**: any number of pages, on lined, grid, dotted or blank paper. The **+** button next to the paper choices starts a new one.
- **Cornell Notes**: Topic / Essential Question, Question & Ideas, Notes and Summary.
- **All Notes**: everything written on those three pages, newest first, with search and a filter by kind.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/notes.webp" alt="Notes!"></td>
<td width="50%"><img src="docs/screenshots/notelist.webp" alt="All Notes"></td>
</tr>
<tr>
<td align="center">Notes!</td>
<td align="center">All Notes</td>
</tr>
</table>

<table>
<tr>
<td width="50%"><img src="docs/screenshots/cornell.webp" alt="Cornell Notes"></td>
<td width="50%"><img src="docs/screenshots/blank.webp" alt="Blank Page"></td>
</tr>
<tr>
<td align="center">Cornell Notes</td>
<td align="center">Blank Page</td>
</tr>
</table>

## Language and settings

Choose **Indonesia** or **English** under **Settings > Language**. Menus, buttons, headings, months, days, messages and the tour all change; what you write is never translated. Until you choose, the planner follows your browser's language.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/id-desktop.webp" alt="Monthly Calendar in Indonesian"></td>
<td width="50%"><img src="docs/screenshots/id-finances.webp" alt="Monthly Finances in Indonesian, with rupiah"></td>
</tr>
<tr>
<td align="center">Monthly Calendar in Indonesian</td>
<td align="center">Monthly Finances in Indonesian, with rupiah</td>
</tr>
</table>

<table>
<tr>
<td width="25%"><img src="docs/screenshots/phone-settings.webp" alt="Settings and backup"></td>
<td width="25%"><img src="docs/screenshots/phone-profile.webp" alt="My profile"></td>
<td width="25%"><img src="docs/screenshots/phone-day.webp" alt="Events on a day"></td>
<td width="25%"><img src="docs/screenshots/id-menu.webp" alt="Main Menu in Indonesian"></td>
</tr>
<tr>
<td align="center">Settings and backup</td>
<td align="center">My profile</td>
<td align="center">Events on a day</td>
<td align="center">Main Menu in Indonesian</td>
</tr>
</table>

- **Text size** from 90% to 115%.
- **Number formats**: plain `1,234.50`, dollar `$1,234.50`, or rupiah `Rp 1.234,50`. Changing the format does not convert amounts.
- **Backup**: export everything to a JSON file and restore it on any device.
- **Reset** one page or the whole planner, with confirmation and Undo.
- **Profile**: shown in the toolbar and on the cover. It is stored in the browser like everything else; there is no online account or sign-in.
- **Autosave**: the save state is shown in the toolbar (on phones, only when a save fails).
- **Offline**: works without a connection after the first visit, when served over HTTPS or `localhost`.
- **Printing**: pages print cleanly from the browser's own print command.

## Run it locally

Opening `index.html` directly in a browser works. To also get the offline copy, serve the folder:

```bash
git clone https://github.com/rimatsaniyah/sunny-planner.git
cd sunny-planner
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy

### GitHub Pages

1. Make sure the files are on the `main` branch of `rimatsaniyah/sunny-planner`.
2. On GitHub, open **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose `main` and `/ (root)`, then **Save**.
5. After a minute or two the planner is at <https://rimatsaniyah.github.io/sunny-planner/>.

The `.nojekyll` file tells GitHub Pages to serve the files as they are. All paths are relative, so it works in a subfolder.

### Netlify

Import the repository, leave the build command empty and set the publish directory to `.`.

## How your data is stored

Everything stays in one `localStorage` entry, `sunny-planner-2027`, in the browser you use. Nothing is uploaded. That also means:

- Each browser and device has its own planner. Use **Settings > Export backup** and **Restore backup** to move between them.
- Clearing site data deletes the planner, so export a backup now and then.
- Browsers allow roughly 5 MB per site. Uploaded photos are shrunk to 480px to save space, and the app warns you if a save does not fit.

```jsonc
{
  "schemaVersion": 1,
  "savedAt": "2027-01-01T08:00:00.000Z",
  "settings": { "edition": "auto", "scale": 100, "currency": "plain", "lang": "", "toured": false },
  "days": { "2027-01-01": { "events": [], "note": "" } }
  // ...one key per module
}
```

- **Schema**: `js/store.js` holds one schema for every module. It supplies the defaults and checks everything that is loaded or imported, so a missing or wrong value becomes a default instead of an error.
- **Migrations**: when the format changes, raise `VERSION` and add a step to `MIGRATIONS`. Older data is upgraded one version at a time and the original is kept under `sunny-planner-2027:before-v<version>`.
- **Unreadable data** is copied to `sunny-planner-2027:unreadable` before the planner starts fresh.
- **Data from a newer version** is never overwritten.
- **Backup files** wrap the same data as `{ "app", "exportedAt", "schemaVersion", "data" }`. A restore is checked first, asks for confirmation and can be undone.

## Project structure

```text
index.html               page shell
manifest.webmanifest     install information
sw.js                    offline copy
.nojekyll
css/
  base.css               colors, fonts, buttons, fields, dialogs
  notebook.css           frames, rings, tabs, paper, headings, cover
  pages.css              layout of each page
  print.css              print and PDF
js/
  lettering.js           script headings as vector shapes
  util.js                shared controls, dates, money, images
  i18n.js                Indonesian translations, month and day names
  store.js               schema, saving, migrations, backup
  pages-planning.js      menu, calendars, to-do, daily, weekly, shopping, finances, overview
  pages-journal.js       trackers, challenge, gratitude, books, movies, cast, playlist, notes
  tour.js                guided tour, text in both languages
  app.js                 routing, tabs, toolbar, settings
assets/
  art/                   artwork slots (see assets/README.md)
  user/                  optional place for your own images
  fonts/, icons/
docs/
  screenshots/           pictures used in this README
```

To swap artwork, replace a file in `assets/art/` with one of the same name. If a file is missing, an SVG or CSS version takes its place. See [assets/README.md](assets/README.md).

To change or add a translation, edit the list in `js/i18n.js`: the English label is the key. Headings use the original PDF lettering in English and a matching script font in Indonesian.

After changing files on a live site, raise the cache name at the top of `sw.js` to clear old offline copies.

## Design attribution

The design follows two PDF planners by **@bysunny**, which are the source of the layouts, palettes, script headings and artwork:

- `SUNNY_Planner2027_Landscape.pdf`
- `SUNNY_Planner_2027_Portrait.pdf`

The headings in `js/lettering.js` and the images in `assets/art/` were extracted from those PDFs. They belong to their respective owners and are not covered by any open license here. If the PDFs contain stock photos or fonts, check that their license allows publishing them before making the site public.

Interface fonts are Montserrat, Poppins, Space Mono, Caveat and Kaushan Script, all under the [SIL Open Font License 1.1](https://openfontlicense.org).
