// Diamond Hub catalog.
//
// Everything the hub shows comes from this file. To add a title, add an object to the
// matching list in CATALOG. Filters come from each category's `filters` list; an item
// shows up under a filter when that name appears in the item's `genres`.

import { COURSES } from './edu/catalog.js';

export const BRAND = {
  name: 'Diamond Hub',
  company: 'Diamond Hands Development',
  tagline: 'Games, movies, shows, learning and music from Diamond Hands Development.',
};

export const STATUS = {
  playable: { label: 'Play now', tone: 'ok', icon: 'play' },
  'coming-soon': { label: 'Coming soon', tone: 'warn', icon: 'clock' },
  'in-development': { label: 'In development', tone: 'dev', icon: 'code' },
};

const SCREEN_GENRES = ['Comedy', 'Sitcom', 'Romance', 'Drama', 'Horror', 'Sci-Fi', 'Action'];

export const CATEGORIES = [
  {
    id: 'gaming',
    label: 'Gaming',
    icon: 'gamepad',
    title: 'Gaming',
    blurb: 'Original games built by Diamond Hands Development. Playable titles open right in your browser.',
    filters: ['Learning', 'Puzzle', 'Card', 'RPG', 'Shooter', 'Fighting', 'Action', 'Adventure', 'Simulation', 'Strategy'],
    statusFilter: true,
    itemNoun: ['game', 'games'],
    emptyTitle: 'New games are in the forge',
    emptyText: 'Nothing here yet. Check back soon.',
  },
  {
    id: 'movies',
    label: 'Movies',
    icon: 'film',
    title: 'Movies',
    blurb: 'Feature films from Diamond Hands Development.',
    filters: SCREEN_GENRES,
    itemNoun: ['movie', 'movies'],
    emptyTitle: 'Movies are on the way',
    emptyText: 'The Diamond Hub screening room is being built. Films will appear here as they premiere.',
  },
  {
    id: 'shows',
    label: 'Shows',
    icon: 'tv',
    title: 'Shows',
    blurb: 'Series and episodes from Diamond Hands Development.',
    filters: SCREEN_GENRES,
    itemNoun: ['show', 'shows'],
    emptyTitle: 'Shows are on the way',
    emptyText: 'The first series are in production. New episodes will appear here as they air.',
  },
  {
    id: 'education',
    label: 'Education',
    icon: 'cap',
    title: 'Education',
    blurb: 'A complete K–12 curriculum, electives and SAT & ACT prep.',
    filters: ['English', 'Math', 'Science', 'Social Studies', 'Coding', 'Economics', 'Law', 'Health', 'Test Prep'],
    itemNoun: ['course', 'courses'],
    emptyTitle: 'Lessons are being recorded',
    emptyText: 'Courses and tutorials will appear here as they are published.',
  },
  {
    id: 'music',
    label: 'Music',
    icon: 'music',
    title: 'Music',
    blurb: 'Albums, singles and game soundtracks.',
    filters: ['Hip-Hop', 'R&B', 'Pop', 'Electronic', 'Lo-Fi', 'Soundtracks'],
    itemNoun: ['release', 'releases'],
    emptyTitle: 'The first drops are coming',
    emptyText: 'Albums, singles and soundtracks will appear here as they are released.',
  },
];

// Games. `url` is where a playable game opens. `art` picks the cover drawn in js/art.js.
// Learning games also set `educational: true` and a `subject` ('math', 'ela' or 'civics'): they earn
// Classroom Credits (see js/classroom.js), list under the Learning filter, and open with the student's
// Diamond Classroom profile attached.
const GAMES = [
  {
    id: 'the-diamond-verse',
    title: 'The Diamond Verse',
    status: 'playable',
    url: 'https://diamondhands89.github.io/The-Diamond-Verse/',
    genres: ['RPG', 'Adventure'],
    platforms: ['Web', 'Mobile'],
    art: 'diamondverse',
    accent: '#7cf3ff',
    tagline: 'Heal a Lattice of 50 realms before the Umbral Rot devours their gods.',
    description:
      'You are the Facetborn, reborn into the Diamondverse and chosen by the goddess Lumeria. Cross Rift Gates through 50 realms in five story arcs, purify the 33 gods the Rot has corrupted, and defend the 17 still holding out against its Heralds.',
    highlights: [
      '50 realms across 5 story arcs, each with its own god, people and side quest',
      'Open-world 3D realms built from 23 biomes, with shrines, landmarks and hidden lairs',
      '16 companions to recruit, 7 of them hidden in the wilds',
      'Plays in the browser on phone, tablet or desktop',
    ],
  },
  {
    id: 'warrior-legacy',
    title: 'Warrior Legacy',
    status: 'playable',
    url: 'https://diamondhands89.github.io/Warrior-Legacy/',
    genres: ['RPG', 'Action', 'Adventure'],
    platforms: ['Web', 'Mobile'],
    art: 'warriorlegacy',
    accent: '#ff7a5c',
    tagline: 'Nobody finds the Mantle on purpose.',
    description:
      'An open-world action RPG with anime-scale combat. You are nobody in particular until the Mantle picks you: a small knot of six lines engraved in your forearm, glowing, and full of the voices of everyone who carried it before you. Block, parry and evade in real time, gather companions who grow with you or turn on you, and make choices that are rarely just good or evil. The Prologue and Act One are playable now, with more of the story on the way.',
    highlights: [
      'Real-time blocking, parrying and evading, with lock-on and shots you can send back',
      'Six classes, 72 skills, awakenings and levels from 1 to 999',
      'Companions who remember what you do, and may leave or betray you',
      'Seven open regions with villages, dungeons and 13 side quests',
      'An Arena for duels, team battles and 18 raid levels, alone or with other players',
    ],
  },
  {
    id: 'lumina',
    title: 'Lumina',
    status: 'playable',
    url: 'https://diamondhands89.github.io/Puzzle1/',
    genres: ['Puzzle'],
    platforms: ['Web', 'Mobile'],
    art: 'lumina',
    accent: '#ff7ad9',
    tagline: 'Connect the light. Endless puzzles, every one solvable.',
    description:
      'A light-connecting puzzle game with endless, procedurally generated levels. Link every tile to the light and beat par while boards grow, branches multiply, and fog tiles, linked tiles and boss levels raise the stakes across eight colour worlds.',
    highlights: [
      'Endless generated levels, every one solvable with an exact par',
      'Difficulty that keeps climbing: bigger boards, fog, linked tiles and bosses',
      'Eight colour worlds with glowing visuals, particles and haptics',
      'Quick sessions that fit anywhere',
    ],
  },
  {
    id: 'chroma-chisel',
    title: 'Chroma Chisel',
    status: 'playable',
    url: 'https://diamondhands89.github.io/Puzzle2/',
    genres: ['Puzzle'],
    platforms: ['Web', 'Mobile'],
    art: 'chromachisel',
    accent: '#ff7ec3',
    tagline: 'Chip the colour, reveal the art.',
    description:
      'A pixel-art colouring puzzle. Send chisels into a few slots that run at the same time, and each one chips away its own colour wherever the picture touches the outside. Fill every slot with colours that are still buried and you run out of room, so pick the right chisel at the right time and fill your gallery with framed artwork.',
    highlights: [
      'Endless pictures in themed collections, every level proven clearable',
      'Several chisels work at once: plan which colour to free up next',
      'A gallery of every artwork you finish, plus mandala masterpiece levels',
      'Glossy pixel art, a pentatonic chipping soundtrack and colour-blind symbols',
    ],
  },
  {
    id: 'doggydoku',
    title: 'DoggyDoku',
    status: 'playable',
    url: 'https://diamondhands89.github.io/DoggyDoku/',
    genres: ['Puzzle'],
    platforms: ['Web', 'Mobile'],
    art: 'doggydoku',
    accent: '#ff9ccf',
    tagline: 'One dog per yard. No touching!',
    description:
      'A cosy logic puzzle. Place one dog in every row, every column and every coloured yard, and keep them apart: dogs can’t touch, not even corner to corner. Every board has exactly one answer and can be solved by logic alone, but a dog in the wrong spot costs one of your three lives. Fetch, Sniff, Dig and Rewind power-ups help when you’re stuck, and a Daily Walk leaderboard and a Squirrel Chase mini game earn more.',
    highlights: [
      'Hundreds of boards from 5×5 to 10×10, every one solvable without guessing',
      'Daily Walk: one puzzle for everyone, a leaderboard, and power-up prizes for the top placers',
      'Squirrel Chase, a one-tap runner that earns power-ups',
      'Ten dogs drawn in code and seven colourways, including a colour-blind-friendly one',
    ],
  },
  {
    id: 'diamond-club-solitaire',
    title: 'Diamond Club Solitaire',
    status: 'playable',
    url: 'https://diamondhands89.github.io/Solitaire/',
    genres: ['Card', 'Puzzle'],
    platforms: ['Web', 'Mobile'],
    art: 'solitaire',
    accent: '#bfe3ff',
    tagline: 'Diamond-cut Klondike. Every deal winnable.',
    description:
      'Klondike solitaire with cards cut like gemstones: ruby hearts, red-diamond diamonds, black-diamond spades and onyx clubs, on a table of diamond-tufted velvet. A built-in solver proves deals winnable, powers its hints, and can rewind you to the last position that can still be won.',
    highlights: [
      'Winnable-deals-only mode, backed by a solver that proved thousands of deals',
      'Solver-backed hints, a Rewind to the last winnable position, and a Jeweler\'s Loupe',
      'A Daily Diamond deal for everyone, with a monthly gem calendar',
      'Draw 1 or Draw 3, a vault of card backs and tables, and procedural crystal sounds',
    ],
  },
  {
    id: 'echo-life',
    title: 'Echo Life',
    status: 'playable',
    url: 'https://diamondhands89.github.io/Echo-Life/',
    genres: ['Simulation'],
    platforms: ['Web', 'Mobile'],
    art: 'echolife',
    accent: '#ffb27a',
    tagline: 'Live a whole life inside a whole family tree.',
    description:
      'A text-based life simulator where you grow up inside an extended family: grandparents, aunts, uncles, cousins and in-laws who marry, feud, lend money, take you in and leave you inheritances. Age up year by year, choose your path, and carry the family line on after you are gone.',
    highlights: [
      'Generated extended family trees with shared households and inheritances',
      '59 careers, school through grad school, plus crime, fame and politics',
      '37 moral dilemmas, and some choices come back years later',
      'Generational play: continue as a child, grandchild, sibling or cousin',
    ],
  },
  {
    id: 'hollow-gale',
    title: 'Hollow Gale',
    status: 'playable',
    url: 'https://diamondhands89.github.io/Plasma-Rush/',
    genres: ['Shooter', 'Action'],
    platforms: ['Web', 'Mobile'],
    art: 'hollowgale',
    accent: '#ffb35c',
    tagline: 'The bells that calmed the storms have started ringing wrong.',
    description:
      'A side-scrolling run-and-gun. You are Juniper Vane, a storm courier with a kite-cloak, fighting through machines with bells for heads to reach the tower that commands them. Dash through gunfire, glide on updrafts, slow the world to line up a shot, and spend the cinders you salvage on new weapons and upgrades.',
    highlights: [
      '25 missions across five acts, each ending in a boss',
      '19 weapons to earn, from a lamp-lighter\'s pistol to bottled daylight, each with its own upgrades',
      'Eight character stats, three difficulties and three stars to chase per mission',
      'Stormwatch, an endless survival mode for every act',
    ],
  },
  {
    id: 'digit-dash',
    title: 'Digit Dash',
    status: 'playable',
    url: 'https://diamondhands89.github.io/Math-1/',
    genres: ['Learning', 'Action'],
    educational: true,
    subject: 'math',
    platforms: ['Web', 'Mobile'],
    art: 'digitdash',
    accent: '#ffb03b',
    tagline: 'Beat the clock. Build the combo. Math from Kindergarten to Calculus.',
    description:
      'A rapid-fire math arcade. Pick your grade, then race a 60-second Sprint or survive on three lives while problems and expressions fly at you. Chain right answers into combos, light up your streak, earn Dash Coins for new looks, and bank Classroom Credits that grow exponentially with your grade level.',
    highlights: [
      'Kindergarten through Grade 12, from counting to derivatives',
      'Sprint, Survival and a daily challenge, with combos, streaks and personal bests',
      'Dash Coins unlock themes and trails; XP levels and badges track your climb',
      'Earns Classroom Credits for Math courses',
    ],
  },
  {
    id: 'problem-pathfinder',
    title: 'Problem Pathfinder',
    status: 'playable',
    url: 'https://diamondhands89.github.io/Math-2/',
    genres: ['Learning', 'Adventure'],
    educational: true,
    subject: 'math',
    platforms: ['Web', 'Mobile'],
    art: 'pathfinder',
    accent: '#ff7a59',
    tagline: 'Every word problem is a trail. Find your way to the answer.',
    description:
      'An expedition through multi-step word problems. Each trail is a set of story problems (shopping trips, road trips, science labs, business plans) that call for the math of your grade, from adding apples to modelling with quadratics. Use trail hints to break problems into steps, see a worked solution after each one, and collect badges at every summit.',
    highlights: [
      'Endless story problems for every grade from K to 12',
      'Step-by-step hints and a worked solution for every problem',
      'Trails, summits and a field journal of the problems you\'ve solved',
      'Earns Classroom Credits for Math courses',
    ],
  },
  {
    id: 'concept-vault',
    title: 'Concept Vault',
    status: 'playable',
    url: 'https://diamondhands89.github.io/Math-3/',
    genres: ['Learning', 'Puzzle'],
    educational: true,
    subject: 'math',
    platforms: ['Web', 'Mobile'],
    art: 'conceptvault',
    accent: '#b28bff',
    tagline: 'Crack the vault, one math concept at a time.',
    description:
      'A math review game. Every concept for your grade sits behind a vault door: read a quick refresher and a worked example, then crack the lock with five practice questions. Earn up to three gems per concept, unlock mixed-review vaults, and see at a glance which ideas you\'ve mastered and which need another look.',
    highlights: [
      '84 concepts from Kindergarten to Calculus, each with a refresher and worked example',
      'Explanations after every answer, so mistakes turn into review',
      'Gem ratings and a mastery map for each grade',
      'Earns Classroom Credits for Math courses',
    ],
  },
  {
    id: 'wordsmith',
    title: 'Wordsmith',
    status: 'playable',
    url: 'https://diamondhands89.github.io/Vocab-1/',
    genres: ['Learning', 'Puzzle'],
    educational: true,
    subject: 'ela',
    platforms: ['Web', 'Mobile'],
    art: 'wordsmith',
    accent: '#ff9f43',
    tagline: 'Forge your vocabulary, word by word.',
    description:
      'A vocabulary game in two modes. In Definitions, pick the right meaning of a word from four choices. In Context Clues, read a sentence or a short passage and work out what the highlighted word most likely means from the words around it. Words are matched to your grade, and every answer comes with the definition and an example.',
    highlights: [
      'Two modes: straight definitions and context clues in sentences and passages',
      'Grade-matched word lists from Kindergarten to Grade 12',
      'A word forge of every word you\'ve mastered, with streaks and ranks',
      'Earns Classroom Credits for English Language Arts courses',
    ],
  },
  {
    id: 'we-the-players',
    title: 'We the Players',
    status: 'playable',
    url: 'https://diamondhands89.github.io/Civics-1/',
    genres: ['Learning', 'Simulation'],
    educational: true,
    subject: 'civics',
    platforms: ['Web', 'Mobile'],
    art: 'wetheplayers',
    accent: '#ff5c7a',
    tagline: 'Explore how the United States government really works.',
    description:
      'An interactive tour of US civics. Explore the Constitution and the three branches as a living map, then play: trivia runs on rights, laws and history, a race to move a bill through Congress, and a checks-and-balances challenge. Difficulty follows grade level, from the basics of rules and leaders up to Supreme Court cases and constitutional law.',
    highlights: [
      'An explorable map of the Constitution, the branches, federalism and your rights',
      'Trivia, How a Bill Becomes Law and Checks & Balances challenges',
      'Four difficulty tiers matched to grade level, with explanations for every answer',
      'Earns Classroom Credits for Social Studies, Civics and U.S. History courses',
    ],
  },
  {
    id: 'corrupted-worlds',
    title: 'Corrupted Worlds',
    status: 'coming-soon',
    url: null,
    genres: ['Action', 'Adventure'],
    platforms: ['TBA'],
    art: 'corrupted',
    accent: '#ff3b5c',
    tagline: 'Something is breaking the worlds apart.',
    description:
      'The next title from Diamond Hands Development. Details are under wraps for now. Check back here for the reveal.',
    highlights: [],
  },
  {
    id: 'eidolon-front',
    title: 'Eidolon Front',
    status: 'in-development',
    url: null,
    genres: ['RPG', 'Strategy'],
    platforms: ['Mobile'],
    art: 'eidolon',
    accent: '#ffd77a',
    tagline: 'Call legends from myth and history to stand against Kronos.',
    description:
      'A mobile-first adventure RPG. Create your Caller, walk a ten-chapter world map, gather heroes from myth and history, and lead them in real-time battles against Kronos and his Hollow armies.',
    highlights: [
      'A prologue and 10 story chapters with branching dialogue',
      'Real-time battles with six classes and 3×3 formations',
      'Bond with heroes through dates and unlockable memory scenes',
      'Gear, stars, faction synergies and an idle camp',
    ],
  },
];

// Movies, shows, education and music use the same shape:
//   { id, title, genres: ['Drama'], year: 2027, description, url, poster: 'assets/posters/x.jpg' }
// `poster` is optional; without it the card draws a gradient poster from the title.
export const CATALOG = {
  gaming: GAMES,
  movies: [],
  shows: [],
  education: COURSES, // the education pages live in js/edu/
  music: [],
};

// Order of the rotating banner on the home page.
export const FEATURED = ['the-diamond-verse', 'warrior-legacy', 'digit-dash', 'chroma-chisel', 'doggydoku', 'diamond-club-solitaire', 'lumina', 'we-the-players', 'echo-life', 'corrupted-worlds'];

export const findGame = id => GAMES.find(g => g.id === id);
export const findCategory = id => CATEGORIES.find(c => c.id === id);
