# Sunny Planner 2027 (`@bysunny`)

Interactive 2027 aesthetic planner web app inspired by the @bysunny Landscape and Portrait PDF editions. It is responsive across mobile and desktop, and saves everything offline in the browser with `localStorage`.

Plain HTML, CSS and JavaScript: no build step, no dependencies, no account, no server.

## Features

### Both editions, one planner

- **Portrait Edition**: spiral rings, side tabs and sticker headings on a dotted desk.
- **Landscape Edition**: colored frames, module tabs on the left, `JAN`-`DEC` tabs on the right, wide multi-column spreads.
- **Auto**: picks Landscape on screens 1024px and wider, Portrait below that.
- Both editions show the same data, so you can switch at any time from the toolbar.
- On phones, each edition becomes a single column with a bottom bar: scrollable month tabs and a list of every page, grouped and with icons. The edition switcher moves into the **View** button.
- Text size from 90% to 115%.

### Pages

| Page | What it does |
| --- | --- |
| Cover, Main Menu | Cover with your name and photo; taped menu cards linking to every page |
| Favorites (star tab) | Pages you starred from the toolbar |
| Year Calendar | All of 2027; click a date to open its events and notes |
| Monthly Calendar | Events on each day, plus Notes, To Do, Goals and Overview for the month |
| To-Do List! | Add, edit, delete, complete, set a priority, filter |
| Daily Routine! | 01:00-24:00 schedule, day selector, water tracker, mood, daily goal, affirmation, to do / buy / contact / sort, thoughts |
| Weekly Checklist | Any number of weeks, each with Notes, Sunday-Saturday checklists and Goals |
| Shopping Stuff! | Wishlists with prices, a `TOTAL` per list and an overall total |
| Monthly Finances | Income, priorities, fixed and additional expenses, savings, debt, automatic totals and `TOTAL BUDGET - TOTAL SPENT` |
| Year Overview | 12 color-coded month cards with goals, highlights and notes |
| Habit Tracker | The same habits by week or by month, with totals and notes |
| Daily Tracker | One thing tracked over 31 days x 12 months, with totals and notes |
| Challenge! | Editable title and a grid of tiles you can color in |
| Explore Something New! | New things to try, with when and done |
| Gratitude Log | Grateful for today, looking forward to tomorrow, every day of the year |
| Book Tracker, Book Review | A bookshelf whose spines fill in as you read; both pages share the same books |
| Movie Tracker | Poster, stars, date watched, notes |
| Favorite Cast | Photo cards with editable category labels |
| Playlist! | Covers, titles, artists and links; YouTube and Spotify links play in the card, other links open in a new tab |
| All Notes | Every note, Cornell note and blank page you have written, newest first, with search |
| Notes!, Cornell Notes, Blank Page | Multiple pages each; Notes and Blank Page switch between lined, grid, dots and blank paper |

### Utilities

- Interface in Indonesian or English, chosen in **Settings > Language**. It starts in the browser's language; what you write is never translated
- Guided tour of the real buttons, in Indonesian or English. It is offered once and can be replayed from the cover, the page list or Settings
- A **+** button for a new note next to the paper choices on the note pages, and one that stays in reach on To-Do List and Explore
- Every toolbar button and quick tab shows its name under the icon
- Autosave, with the save state shown in the toolbar (on phones, only when a save fails)
- JSON backup and restore
- Reset one page or the whole planner, with confirmation and Undo
- Profile with a name, photo and short text, shown in the toolbar and on the cover. It is stored in the browser like everything else; there is no online account
- Cover button at the top left of every page
- Pages stay printable from the browser's own print command
- Number formats: plain `1,234.50`, dollar `$1,234.50`, or rupiah `Rp 1.234,50`
- Works offline after the first visit when served over HTTPS or `localhost`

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
