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
| **Gaming** | The Diamond Verse, Warrior Legacy, Lumina, Chroma Chisel, Diamond Club Solitaire, Echo Life and Hollow Gale, plus five learning games: Digit Dash, Problem Pathfinder, Concept Vault, Wordsmith and We the Players (playable: clicking one opens its GitHub Pages site), Corrupted Worlds (coming soon) and Eidolon Front (in development). Filters: Learning, Puzzle, Card, RPG, Shooter, Fighting, Action, Adventure, Simulation, Strategy, plus All / Play now / Coming soon. |
| **Diamond Classroom** | Real teachers (`#/teachers`, plans at `#/classroom/plans`) and Classroom Credits (`#/classroom`): students earn Classroom Credits in the learning games and send them to their teacher; teachers create classes and see rosters. See below. |
| **Movies** | Empty, with the filters Comedy, Sitcom, Romance, Drama, Horror, Sci-Fi, Action. |
| **Shows** | Empty, with the same filters as Movies. |
| **Education** | 64 semester courses: a full K–12 core (English, math, science and social studies for every grade), the high school diploma requirements, electives (Web Development, U.S. Law, Anatomy and Physiology, Psychology, Business) and SAT and ACT prep. See [Education](#education) below. |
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

## Education

Every course is one semester: 4 units of 4 weekly lessons, a test after each unit, a midterm after
week 8 and a final after week 16 (18 weeks). Students get:

- **Lessons** with objectives, a reading, key terms, and live code playgrounds in the coding course.
- **Quizzes** after each lesson, graded instantly with an explanation for every answer. Choices are
  shuffled each time.
- **Assignments**: coding assignments are checked automatically in the browser; written
  assignments have a rubric and can get feedback from the AI tutor.
- **Unit tests, a midterm and a final** (the exams draw a fresh random set of questions each attempt),
  with timed practice at real test pace for the SAT and ACT.
- **A running grade**: quizzes 30%, assignments 30%, unit tests 20%, exams 20%.
- **A read-aloud instructor**: "Listen" reads any lesson aloud with the device's built-in voices,
  highlighting each paragraph, with speed and voice controls.
- **Ask Agent Diamond Hands**: an AI tutor chat on every education page that knows which lesson is open. It's a Diamond Pass feature and is switched off during quizzes and tests.
- **Exam mode**: quizzes and tests open full screen. Leaving full screen, switching windows or apps, or locking the phone ends the attempt and submits the answers given so far.
- **Graduation requirements** page mapping courses to a typical U.S. diploma.

Progress is saved in the student's browser only; there are no accounts yet.

### How much is written

| Depth | Courses |
| --- | --- |
| **Full course**: every lesson, quiz, assignment and test | Web Development (HTML, CSS, JS), SAT Prep, ACT Prep |
| **Unit 1 written**, rest outlined | Economics, Introduction to U.S. Law, Human Anatomy and Physiology |
| **Syllabus set**: 16 weekly lesson titles; lessons are taught by the AI tutor until written | All other courses (K–12 core, high school requirements, Psychology, Business) |

To write more, add lessons to a content file in `js/edu/content/` (copy the shape of
`economics.js`), set `content` and `depth` on the course in `js/edu/catalog.js`, and add the file to
`loaders` in `js/edu/views.js`.

### Turning on the AI tutor

The tutor's server code is `netlify/functions/tutor.mjs`. It uses Claude through the official
Anthropic SDK, streams answers back, keeps the API key on the server, and has a system prompt built
for students: grade-appropriate answers, hints instead of handing over graded answers, no collection
of personal information, and a pointer to a trusted adult and the 988 lifeline if a student
mentions being unsafe.

1. Deploy the site to Netlify (GitHub Pages can't run server code).
2. In Netlify, add the environment variable `ANTHROPIC_API_KEY` with a key from console.anthropic.com.
3. That's it: the site calls `/api/tutor` automatically.

On GitHub Pages the tutor runs in **offline mode**: it answers from the open lesson's text and can
quiz students with the lesson's questions.

### Before offering courses to schools

- **Standards alignment and review**: map each course to the state standards it will be used in
  (Common Core, NGSS, state social studies standards, CSTA for computer science) and have
  certified teachers review the content. States and districts approve courses for credit.
- **Student privacy**: before collecting any student data, plan for FERPA and COPPA (and state
  student-privacy laws), and sign data-privacy agreements with districts.
- **Accounts and teacher tools**: rostering (Clever or ClassLink), teacher dashboards and
  gradebook sync, and LMS integration (LTI for Canvas, Schoology, Google Classroom).
- **Accessibility**: an independent WCAG 2.1 AA audit (an accessibility conformance report, or ACR,
  is often required in procurement).
- **Ads**: schools generally won't accept ads shown to students; plan an ad-free school license.

## Teachers: Diamond Classroom

Education is built around real teachers. Families shop for teachers by subject and level, compare
styles, schedules, class sizes, parent involvement and prices, then join a class or book tutoring.
The course library and Agent Diamond Hands are supporting tools.

| Page | What it does |
| --- | --- |
| `#/education` | Teachers-first landing: shop by subject, featured teachers, then the course library |
| `#/teachers` | Find a teacher: search plus filters for subject, level, classes or tutoring, budget, parent involvement and class size |
| `#/teachers/<id>` | Teacher profile: bio, style, credentials, classes and tutoring rate |
| `#/teachers/<id>/class/<class>` | Class page with the teacher's rules, the parent contract, and Enroll or Join waitlist |
| `#/classroom/plans` | Mission statement, Diamond Classroom plans, how it works, safety standards |
| `#/teach` | Classroom builder for teachers: profile, tutoring rate, and per-class settings |
| `#/my-learning` | A family's classes, signed contracts and tutoring requests |

**Pricing** lives in `CLASSROOM` in `js/edu/teachers.js`:

- `plans`: your Diamond Classroom subscription prices (placeholders: Student $9.99/month, Family $19.99/month).
  A plan lets students join any teacher's class.
- `tutoringFee`: the share of each tutoring payment Diamond Hub keeps (placeholder 10%). Teachers set
  their own hourly rates; families don't need a plan to book tutoring.
- `showSamples`: the eight sample teacher profiles (fictional, labeled "Sample profile"). Set to
  `false` once real teachers join.

**What teachers control, per class:** course, schedule, start date, class size limit, format (live,
hybrid, self-paced), deadline policy (firm, grace period with a late penalty, or flexible), parent
involvement (student-led, weekly updates, check-ins, or a signed parent contract with their own
terms), and whether Agent Diamond Hands is allowed, hints only, or off. The tutor enforces that last
setting for enrolled students.

**Test mode:** subscriptions, enrollments, contracts, tutoring requests and teacher drafts are saved in
the browser so the whole flow can be tried.

**The real backend is built but not live.** Accounts, teacher verification, payments and payouts,
enrollment with seat limits and waitlists, class calendars and video, and parent-visible messaging
are in `supabase/` (database) and `netlify/` (server API), with a browser client in `js/backend.js`.
Each service stays off until its keys are added. Read **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**
for how it fits together, the compliance requirements, and the launch checklist. Tests:
`npm test` (server) and `npm run test:db` (database).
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
js/edu/catalog.js      every course, its syllabus, and graduation requirements
js/edu/views.js        education pages: catalog, course, lesson, quiz, assignment, test
js/edu/content/        fully written courses (lessons, quizzes, assignments, tests)
js/edu/voice.js        the read-aloud instructor
js/edu/tutor.js        Agent Diamond Hands, the AI tutor (chat panel and offline mode)
js/edu/progress.js     progress and grades, saved in the browser
netlify/functions/     server functions: the AI tutor, the Diamond Classroom API and webhooks
netlify/lib/           shared server code: config, rules, services, API routes
supabase/              database schema, access rules and database tests
js/backend.js          browser client for sign-in and the API (off until launch)
docs/ARCHITECTURE.md   how the backend works, compliance, launch checklist
css/education.css      education styling
sw.js                  offline support / install
manifest.webmanifest   PWA manifest
assets/icons/          app icons
```
