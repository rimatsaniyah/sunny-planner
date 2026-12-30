# Artwork slots

Every file in `art/` can be replaced by another image with the same name. Keep roughly the same proportions; the layout does not depend on exact pixel sizes. If a file is missing, the planner draws an SVG or CSS version instead.

| File | Size now | Where it shows |
| --- | --- | --- |
| `cover-landscape.webp` | 1920x1079 | Cover, Landscape Edition |
| `cover-portrait.webp` | 1300x1947 | Cover, Portrait Edition |
| `taped-card.webp` | 919x519 | Main Menu cards |
| `paper-green.webp` | 1000x600 | Calendar background |
| `torn-top.webp`, `torn-wide.webp` | 1600x351, 2000x308 | Torn paper above the calendars |
| `torn-dark-top.webp`, `torn-dark-bottom.webp` | 1600x376, 1600x294 | Torn paper on To-Do List and Explore |
| `torn-menu-bottom.webp` | 1600x359 | Torn paper under the Main Menu |
| `daisies-left.webp`, `daisies-right.webp` | 456x480, 480x372 | Daisies beside headings |
| `daisy-big.webp`, `daisy-cluster.webp` | 720x672, 461x480 | Calendar corners |
| `daisy-leaf.webp` | 480x448 | `@bysunny` footer |
| `stem-single.webp`, `stem-double.webp` | 211x480, 305x480 | Shopping lists |
| `bookshelf.webp` | 1400x2314 | Book Tracker. Transparent; the clickable books in `js/pages-journal.js` follow this drawing, so a different shelf needs new coordinates |

## Your own photos

Movie posters, cast photos, covers and playlist art can be uploaded in the app. To keep them out of browser storage, put them in `assets/user/` and enter a path such as `assets/user/photo.jpg` in the image dialog. Anything committed here is public if the repository is public.

## Sources

The images in `art/` were extracted from `SUNNY_Planner2027_Landscape.pdf` and `SUNNY_Planner_2027_Portrait.pdf`. Fonts in `fonts/` are Latin subsets of Montserrat, Poppins, Space Mono, Caveat and Kaushan Script, licensed under the SIL Open Font License 1.1 (<https://openfontlicense.org>).
