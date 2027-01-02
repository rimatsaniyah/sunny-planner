# Sunny Planner 2027 (`@bysunny`)

**English** | [Bahasa Indonesia](README.id.md)

Interactive 2027 aesthetic planner web app inspired by the @bysunny Landscape and Portrait PDF editions. It is responsive across mobile and desktop, available in Indonesian and English, and saves everything offline in the browser with `localStorage`.

Plain HTML, CSS and JavaScript: no build step, no dependencies, no account, no server.

**[Open the planner](https://rimatsaniyah.github.io/sunny-planner/)**

<img src="docs/screenshots/cover.webp" alt="Cover of the planner in the Landscape Edition">

## Contents

- [Features](#features)
- [Quick start](#quick-start)
- [Two editions](#two-editions)
- [On a phone](#on-a-phone)
- [Planning pages](#planning-pages)
- [Tracking pages](#tracking-pages)
- [Books, movies and music pages](#books-movies-and-music-pages)
- [Notes pages](#notes-pages)
- [Language and settings](#language-and-settings)
- [Questions](#questions)
- [Run it locally](#run-it-locally)
- [Deploy](#deploy)
- [How your data is stored](#how-your-data-is-stored)
- [Project structure](#project-structure)
- [Design attribution](#design-attribution)

The screenshots use made-up sample data. A new planner starts empty.

## Features

| Group | Page | What it is for |
| --- | --- | --- |
| **Planning** | [Year Calendar](#year-calendar) | All 12 months of 2027 on one page |
|  | [Monthly Calendar](#monthly-calendar) | A page for every month, with events on each day |
|  | [To-Do List!](#to-do-list) | Tasks with a priority and a done state |
|  | [Daily Routine!](#daily-routine) | A full page for each day of the year |
|  | [Weekly Checklist](#weekly-checklist) | Checklists from Sunday to Saturday, week by week |
|  | [Shopping Stuff!](#shopping-stuff) | Wishlists that add themselves up |
|  | [Monthly Finances](#monthly-finances) | A budget for every month |
|  | [Year Overview](#year-overview) | The whole year on 12 colored cards |
| **Tracking** | [Habit Tracker!](#habit-tracker) | Habits by week or by month |
|  | [Daily Tracker](#daily-tracker) | One thing, tracked all year |
|  | [Challenge!](#challenge) | A grid of tiles to color in |
|  | [Explore Something New!](#explore-something-new) | A list of new things to try |
|  | [Gratitude Log](#gratitude-log) | Two lines for every day of the year |
| **Books, movies and music** | [Book Tracker](#book-tracker) | A bookshelf that fills in as you read |
|  | [Book Review](#book-review) | Review cards for the same books |
|  | [Movie Tracker](#movie-tracker) | What you watched and how it was |
|  | [Favorite Cast](#favorite-cast) | Photo cards for favorite characters |
|  | [Playlist!](#playlist) | Your songs on small players |
| **Notes** | [Notes!](#notes) | Notes with a title |
|  | [Cornell Notes](#cornell-notes) | For studying and meetings |
|  | [Blank Page](#blank-page) | Free writing on a full page |
|  | [All Notes](#all-notes) | Everything you have written, in one list |

**For the whole planner**

- **Two editions**, Landscape and Portrait, that share the same data
- **Phone, tablet and desktop** layouts
- **Indonesian and English** interface
- **Guided tour** that points at the real buttons
- **Autosave** in your browser, with no account
- **Backup and restore** with one file
- **Undo** for most deletions, resets and restores
- **Profile** with your name and photo on the cover
- **Favorites** for the pages you use most
- **Text size** from 90% to 115%
- **Number formats**: plain, dollar and rupiah
- **Your own pictures** for books, movies, cast and playlists
- **Offline use** after the first visit
- **Printing** from the browser, without the buttons and tabs

## Quick start

1. Open the planner and tap **Open planner** on the cover.
2. Choose a page from the Main Menu, the tabs, or **Pages** on a phone.
3. Tap any line and type. Everything is saved automatically.
4. Now and then, use **Settings > Export backup** to keep a copy.

The guided tour is offered on the first visit. **How to use** on the cover starts it again.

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

The buttons at the top of every page:

| Button | What it does |
| --- | --- |
| Cover | Goes back to the front cover |
| View | On phones, chooses Auto, Portrait or Landscape. Wider screens show the choices in the toolbar |
| Favorite | Adds the open page to the Favorites tab, or removes it |
| Profile | Your name, photo and a short text. Clicking them on the cover opens the same window |
| Settings | Language, tour, edition, text size, number format, backup and reset |

## Two editions

Both editions show the same data, so switching never loses anything.

- **Landscape Edition**: colored frames, page tabs on the left, `JAN`-`DEC` tabs on the right and wide multi-column spreads
- **Portrait Edition**: spiral rings, side tabs and sticker headings on a dotted desk
- **Auto**: Landscape on screens 1024px and wider, Portrait below that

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

Every page becomes a single column. The bottom bar holds the Main Menu, month tabs you can swipe, and **Pages**, a list of every page with icons.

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
<td width="25%"><img src="docs/screenshots/phone-day.webp" alt="Events on a day"></td>
<td width="25%"><img src="docs/screenshots/phone-todo.webp" alt="To-Do List"></td>
<td width="25%"><img src="docs/screenshots/phone-habits.webp" alt="Habit Tracker"></td>
</tr>
<tr>
<td align="center">Monthly Calendar</td>
<td align="center">Events on a day</td>
<td align="center">To-Do List</td>
<td align="center">Habit Tracker</td>
</tr>
</table>

## Planning pages

### Year Calendar

- Click any date to open its events and notes
- A dot marks days that hold something, and today is highlighted
- Click a month name to open that month

<img src="docs/screenshots/year.webp" alt="Year Calendar">

### Monthly Calendar

- Click a date to add events. Each event can have a time and be marked done
- Events are sorted by time and shown on the calendar; on phones a dot shows instead
- Write notes for the day, or go straight to its Daily Routine
- Every month has its own Notes, To Do, Goals and Overview
- Jump between months with the `JAN`-`DEC` tabs

<img src="docs/screenshots/month.webp" alt="Monthly Calendar">

### To-Do List!

- Type on any empty line to add a task, or use the **+** button that stays in reach while you scroll
- Set a Low, Medium or High priority, each with its own color
- Show all, open or done tasks, and filter by priority
- See how many are done, and undo a deletion

<img src="docs/screenshots/todo.webp" alt="To-Do List!">

### Daily Routine!

- Hour-by-hour schedule from 01:00 to 24:00
- Shows that day's events from the calendar
- Move by arrows, date picker or the `S M T W T F S` day selector
- Water tracker with six glasses, and four moods
- Daily goal, affirmation and thoughts
- Lists for To do, To buy, To contact and To sort

<img src="docs/screenshots/daily.webp" alt="Daily Routine!">

### Weekly Checklist

- Add as many weeks as you need and name each one
- Eight checkable lines per day
- Notes and Goals for every week

<img src="docs/screenshots/weekly.webp" alt="Weekly Checklist">

### Shopping Stuff!

- Items with prices, as many lines and lists as you like
- A `TOTAL` for each list and an overall total, updated as you type

<img src="docs/screenshots/shopping.webp" alt="Shopping Stuff!">

### Monthly Finances

- Income sources, and things to buy or pay first
- Fixed and additional expenses, each with Budget and Spent
- Savings, and debt paid
- Every total is calculated for you, including `TOTAL BUDGET - TOTAL SPENT`
- The Landscape Edition shows two months on one page

<img src="docs/screenshots/finances.webp" alt="Monthly Finances">

### Year Overview

- Goals, Highlights and Notes for each month
- Click a month name to open its calendar

<img src="docs/screenshots/overview.webp" alt="Year Overview">

## Tracking pages

### Habit Tracker!

- Tick each day; both views show the same ticks
- Totals per habit and per day
- Separate notes for each week and month

<img src="docs/screenshots/habits.webp" alt="Habit Tracker!">

### Daily Tracker

- Name what you track, then tick it on a 31 days x 12 months grid
- Totals by day and by month, with a note for each row

<img src="docs/screenshots/tracker.webp" alt="Daily Tracker">

### Challenge!

- Name your challenge and write on each tile
- Eight colors, and a count of finished tiles
- Starts with 30 tiles; add or remove five at a time

<img src="docs/screenshots/challenge.webp" alt="Challenge!">

### Explore Something New!

- Write what, and when or where
- Show all, open or done ideas

<img src="docs/screenshots/explore.webp" alt="Explore Something New!">

### Gratitude Log

- Things I'm grateful for today
- Tomorrow, I look forward to

<img src="docs/screenshots/gratitude.webp" alt="Gratitude Log">

## Books, movies and music pages

### Book Tracker

- Tap a blank book on the shelf, or **Add book**
- Title, author, category, pages, status, stars, cover and spine color
- Spines are pale for to read, half for reading and full when finished
- Counts finished books and pages read

<img src="docs/screenshots/books.webp" alt="Book Tracker">

### Book Review

- Shares its books with the Book Tracker, so nothing is typed twice
- Cover, stars, category, pages and review notes

<img src="docs/screenshots/reviews.webp" alt="Book Review">

### Movie Tracker

- Poster, title, five stars, date watched and notes

<img src="docs/screenshots/movies.webp" alt="Movie Tracker">

### Favorite Cast

- Starts with nine categories, such as Top Dudes!, Queen Bees! and Villain Squad
- Rename categories, or add and delete cards

<img src="docs/screenshots/cast.webp" alt="Favorite Cast">

### Playlist!

- Cover, title, artist and link for each track
- YouTube and Spotify links play in the card; other links open in a new tab
- Previous, next, shuffle and repeat

<img src="docs/screenshots/playlist.webp" alt="Playlist!">

Pictures can be uploaded from your device, or read from a web address or the `assets/` folder.

## Notes pages

### Notes!

- As many pages as you need
- Lined, grid, dotted or blank paper for each page
- **New note** sits next to the paper choices

<img src="docs/screenshots/notes.webp" alt="Notes!">

### Cornell Notes

- Topic / Essential Question, Question & Ideas, Notes and Summary

<img src="docs/screenshots/cornell.webp" alt="Cornell Notes">

### Blank Page

- The same four papers, without a title or frame

<img src="docs/screenshots/blank.webp" alt="Blank Page">

### All Notes

- Collects Notes, Cornell Notes and Blank Page, newest first
- Search the text, or filter by kind
- Open or delete a note from the list, with Undo

<img src="docs/screenshots/notelist.webp" alt="All Notes">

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
<td width="25%"><img src="docs/screenshots/phone-settings.webp" alt="Settings"></td>
<td width="25%"><img src="docs/screenshots/phone-profile.webp" alt="Profile"></td>
<td width="25%"><img src="docs/screenshots/id-menu.webp" alt="Main Menu in Indonesian"></td>
<td width="25%"><img src="docs/screenshots/phone-finances.webp" alt="Monthly Finances on a phone"></td>
</tr>
<tr>
<td align="center">Settings</td>
<td align="center">Profile</td>
<td align="center">Main Menu in Indonesian</td>
<td align="center">Monthly Finances on a phone</td>
</tr>
</table>

| Setting | Options |
| --- | --- |
| Language | Indonesia or English |
| Edition | Auto, Portrait or Landscape |
| Text size | 90% to 115% |
| Numbers and currency | Plain `1,234.50`, dollar `$1,234.50` or rupiah `Rp 1.234,50`. Only the format changes; amounts are not converted |
| Backup | Export everything to a JSON file, or restore one |
| Start over | Reset the open page or the whole planner. Your settings and profile are kept |

## Questions

**Do I need an account?** No. Your profile is only a name and photo kept in your browser.

**Can other people see what I write?** No. It is not uploaded anywhere, though anyone using the same browser can open it.

**Why is my planner empty on another device?** Each browser keeps its own copy. Export a backup on the first device and restore it on the second. Restoring replaces what is there.

**What can make me lose my planner?** Clearing the browser's site data, or writing in a private window. Export a backup now and then.

**Why do I still see the old version after an update?** Reload the page once or twice. Your planner stays as it is.

**How do I print or save a PDF?** Open the page and use your browser's print command (`Ctrl+P` or `Cmd+P`).

**Can I use another year?** Not yet. The calendars are made for 2027.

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
README.md, README.id.md   this guide, in English and Indonesian
docs/
  screenshots/           pictures used in the guides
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
