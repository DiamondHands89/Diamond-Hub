# Diamond Hub

The home of everything from **Diamond Hands Development**: gaming, movies, shows, education and music.

Diamond Hub is an installable web app (PWA). It runs in any browser, and on phones it can be added to the
home screen, where it opens full screen like a native app. There is no build step and nothing to install.

## Run it

```
python3 -m http.server 8000      # then open http://localhost:8000
```

Any static file server works. (Opening `index.html` straight from disk won't work, because browsers block
JavaScript modules on `file://` URLs.)

## Deploy on GitHub Pages

Settings → Pages → Deploy from a branch → `main` / root. The `.nojekyll` file is already in place.
Bump `VERSION` in `sw.js` on each deploy so returning visitors get the new files.

## What's inside

| Section | Today |
| --- | --- |
| **Gaming** | The Diamond Verse, Lumina, Chroma Chisel and Echo Life, plus five learning games: Digit Dash, Problem Pathfinder, Concept Vault, Wordsmith and We the Players (playable: clicking one opens its GitHub Pages site), Corrupted Worlds (coming soon) and Eidolon Front (in development). Filters: Learning, Puzzle, RPG, Shooter, Fighting, Action, Adventure, Simulation, Strategy, plus All / Play now / Coming soon. |
| **Diamond Classroom** | `#/classroom`: students earn Classroom Credits in the learning games and send them to their teacher; teachers create classes and see rosters. See below. |
| **Movies** | Empty, with the filters Comedy, Sitcom, Romance, Drama, Horror, Sci-Fi, Action. |
| **Shows** | Empty, with the same filters as Movies. |
| **Education** | Empty, with the filters Coding, Game Dev, Design, Business, Fitness. |
| **Music** | Empty, with the filters Hip-Hop, R&B, Pop, Electronic, Lo-Fi, Soundtracks. |
| **Diamond Pass** | Paid membership that turns off every ad on Diamond Hub. |

Each game card's ⓘ button opens a details page with the description, highlights, genres and platforms.

## Add or change content: `js/data.js`

Everything on the hub comes from `js/data.js`.

- **Add a game:** add an object to `GAMES`. Set `status` to `playable` (and give it a `url`), `coming-soon` or
  `in-development`. Its `genres` decide which filters it shows under. `art` picks a cover drawn in `js/art.js`;
  leave it out and the card gets a gradient cover instead.
- **Add a movie, show, course or album:** add `{ id, title, genres, year, description, url, poster }` to the
  matching list in `CATALOG`. `poster` is an optional image path (portrait, 2:3).
- **Change a section's filters:** edit that category's `filters` list in `CATEGORIES`.
- **Change the home banner:** edit `FEATURED`.

## Learning games and Diamond Classroom

| Game | Repo | Subject | Plays |
| --- | --- | --- | --- |
| Digit Dash | Math-1 | Math | Timed quick problems and expressions: Sprint, Survival, Daily Dash, Practice |
| Problem Pathfinder | Math-2 | Math | Expeditions of five multi-step word problems, with hints and worked solutions |
| Concept Vault | Math-3 | Math | Concept review: refresher, worked example, five-question vault, gem ratings |
| Wordsmith | Vocab-1 | English Language Arts | Definitions and context clues (sentences and passages) |
| We the Players | Civics-1 | Civics & Government | Explorable government map, trivia, Bill to Law, Checks & Balances |

Each one is listed in `GAMES` with `educational: true` and a `subject`, shows under the **Learning** filter, and
opens at `https://diamondhands89.github.io/<Repo>/`. Players pick their grade (K–12) in every game.

### Classroom Credits

- Every finished round earns credits. The most one round can earn grows exponentially with grade (about 1.75×
  per grade): Kindergarten through Grade 5 earn 1–10, middle school 18–54, and high school 94, 164, 287 and 503.
- Accuracy matters more than speed, and a round under 50% correct earns nothing, so guessing doesn't pay.
- Teachers create a class (`#/classroom?tab=teacher`), choose its course subject and rules: **daily or weekly**
  credit, a minimum number of minutes played per day or week, an optional cap and an optional minimum grade level.
  Only games in a subject aligned with the course count: Math games for Math, Wordsmith for ELA and Reading,
  We the Players for Social Studies, Civics and U.S. History, and all three for Homeroom.
- Students join with the class's join link, then tap **Send progress to teacher**. The teacher opens the progress
  link (or pastes the code) and sees minutes, game credits and Classroom Credits per student, per day or week,
  and can export a CSV.

### How credits get from a game to the hub

There is no server. Everything is kept in the browser:

- When a student opens a learning game from Diamond Hub, the link carries the hub's address and the student's
  profile (`?dh=…&sid=…&sn=…`), so rounds are tagged with that student.
- If the hub and the games are on the same site (all on `diamondhands89.github.io`), the hub reads the games'
  rounds directly. If the hub is somewhere else (Netlify, a custom domain), each game shows **Send to Diamond Hub**,
  which opens the hub with the rounds in the link.
- Join links, progress reports and credit links carry a checksum, so mistyped or edited codes are rejected. They
  are not cheat-proof: a determined student with the join link could forge a report. Treat Classroom Credits as an
  engagement reward, not a gradebook of record. Accounts and a server can replace this later by changing only the
  storage functions in `js/classroom.js`.

### Keep `classroom.js` in sync

`js/classroom.js` holds the credit formula, the subjects and the code formats. An identical copy lives in each
learning game's `js/classroom.js`; if you change one, copy it to all six repos. If the hub moves off
`diamondhands89.github.io/Diamond-Hub/`, update `DEFAULT_HUB` in every copy (games opened from the hub already
know its address).

## Ads: `js/ads.js`

The hub has three ad placements: a banner (leaderboard) on the home and category pages, an in-feed card in
category grids, and a sidebar rectangle on game pages. Each slot is labelled "Advertisement".

- `ADS.provider = 'house'` (default) fills the slots with Diamond Hands promos (Diamond Pass and the games).
- `ADS.provider = 'adsense'` switches to Google AdSense. Fill in `ADS.adsense.client` (`ca-pub-…`) and one ad
  unit id per slot. AdSense also needs an `ads.txt` at the root of your domain and a privacy policy page,
  so it works best on a custom domain rather than a `github.io` sub-path.

Diamond Pass members never see a slot, and the ad network's script is never loaded for them.

## Diamond Pass subscriptions: `js/pass.js`

Plans and prices live in `PLANS` (placeholders: $4.99/month and $39.99/year).

- `PAYMENTS.mode = 'sandbox'` (default): subscribing turns the Pass on in that browser and charges nothing.
  The checkout sheet and the Pass page both say it's test mode.
- `PAYMENTS.mode = 'live'`: uses Stripe Payment Links, so no server is needed to take payment.
  1. In Stripe, create a recurring price and a Payment Link for each plan.
  2. Set each link's after-payment redirect to `https://<your-site>/#/pass?welcome=monthly` (or `yearly`).
  3. Paste the links into `PAYMENTS.links`, and optionally your customer-portal link into `PAYMENTS.manageUrl`.
- `PAYMENTS.mode = 'disabled'`: plans are shown but Subscribe is turned off.

**Before charging real money at scale:** the Pass is stored in the browser, so it doesn't follow a member to
another device, and a determined visitor could fake it. The proper setup is accounts plus a server that
listens for Stripe webhooks and tells the hub who's subscribed. The Pass also covers Diamond Hub itself; ads
inside a game (Lumina's AdMob ads, for example) stay until that game checks the member's Pass too.

## Files

```
index.html             app shell
css/styles.css         all styling (design tokens at the top)
js/app.js              router and pages
js/data.js             catalog: categories, filters, games, media
js/art.js              SVG cover art for each game
js/ads.js              ad slots (house promos or AdSense)
js/pass.js             Diamond Pass plans and checkout
js/classroom.js        Classroom Credits: credit formula, ledger, join/report codes (shared with the games)
js/classroom-ui.js     Diamond Classroom pages: student, teacher, class roster, link handlers
js/icons.js            icons and the Diamond Hub logo mark
sw.js                  offline support / install
manifest.webmanifest   PWA manifest
assets/icons/          app icons
```
