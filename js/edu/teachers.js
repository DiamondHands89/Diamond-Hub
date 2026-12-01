// Diamond Hub Teachers: the teacher marketplace.
//
// Families shop for real teachers by subject and level. Two ways to learn:
//   • Classes: teacher-led classes, open to anyone with a Diamond Classroom subscription.
//     The subscription price is set by Diamond Hands Development (CLASSROOM below).
//   • Private tutoring: one-on-one sessions, paid per session at a rate each teacher sets.
// Teachers decide how their classrooms run: size limits, parent involvement and contracts,
// deadlines and late work, schedule, format, and whether Agent Diamond Hands may be used.

/* ───────── settings for Diamond Hands Development ───────── */

export const CLASSROOM = {
  // 'sandbox': subscribing and enrolling work in this browser and charge nothing (for testing).
  // 'live': connect real payments first (see README: Teachers).
  mode: 'sandbox',
  currency: 'USD',
  // Your Diamond Classroom prices. Placeholders: change them to whatever you decide.
  plans: [
    { id: 'student', name: 'Student', price: 9.99, interval: 'month', seats: 1, note: 'One student, unlimited classes.' },
    { id: 'family', name: 'Family', price: 19.99, interval: 'month', seats: 4, note: 'Up to four students in one household.', best: true },
  ],
  // Share of each private-tutoring payment kept by Diamond Hub. Teachers keep the rest.
  tutoringFee: 0.1,
  // Sample teacher profiles show how the marketplace works. Set to false once real teachers join.
  showSamples: true,
};

export const MISSION = {
  title: 'Every family deserves a great teacher, wherever they live.',
  body: [
    'Diamond Classroom connects students with real, certified teachers in every subject and at every grade level, without being limited by zip code, school district or schedule.',
    'Teachers run their own classrooms their own way: they set class sizes, choose how involved parents should be, decide on deadlines and late work, and set their own rates for private tutoring. Families choose the teacher, the style and the schedule that fit their child.',
    'We keep classes affordable with one low subscription, keep tutoring prices fair and transparent, and give every student AI help from Agent Diamond Hands as an extra tool, never a replacement for a teacher.',
  ],
};

/* ───────── choices teachers make for each class ───────── */

export const FORMATS = {
  live: { label: 'Live online class', icon: 'play', text: 'Scheduled video lessons with the whole class.' },
  hybrid: { label: 'Live + self-paced', icon: 'refresh', text: 'Weekly live sessions plus lessons students do on their own time.' },
  selfpaced: { label: 'Self-paced with office hours', icon: 'clock', text: 'Students work through lessons on their own schedule, with teacher office hours and feedback.' },
};

export const PARENT_LEVELS = {
  none: { label: 'Student-led', short: 'Student-led', text: 'Students manage their own work. Parents can view grades any time.' },
  updates: { label: 'Weekly parent updates', short: 'Weekly updates', text: 'The teacher sends parents a progress update every week.' },
  meetings: { label: 'Parent check-ins', short: 'Parent check-ins', text: 'Parents join a short check-in with the teacher during the semester.' },
  contract: { label: 'Parent contract required', short: 'Parent contract', text: 'A parent or guardian signs the teacher\'s contract before the student starts.' },
};

export const AI_POLICIES = {
  on: { label: 'Agent Diamond Hands allowed', short: 'AI tutor allowed' },
  hints: { label: 'Agent Diamond Hands: hints only', short: 'AI hints only' },
  off: { label: 'Agent Diamond Hands turned off', short: 'No AI tutor' },
};

export function deadlineLabel(d) {
  if (!d || d.policy === 'flexible') return 'Flexible deadlines within each unit';
  if (d.policy === 'strict') return 'Firm deadlines: late work is not accepted';
  return `${d.days}-day grace period, then −${d.penalty}% per day late`;
}

/* ───────── sample teachers ───────── */
// Fictional people, shown with a "Sample profile" label. Replace with real teachers at launch.

const SAMPLES = [
  {
    id: 'renee-alvarez', name: 'Renée Alvarez', headline: 'Elementary teacher who makes reading and math click',
    location: 'Phoenix, Arizona', tz: 'MT', years: 12, languages: ['English', 'Spanish'],
    credentials: ['Certified elementary teacher (K–8)', 'M.Ed., Reading and Literacy'],
    subjects: ['ela', 'math'], levels: ['elementary'],
    bio: 'I\'ve taught kindergarten through fifth grade for twelve years, in classrooms and online. I love the moment a struggling reader suddenly takes off.',
    style: 'Short, playful lessons with lots of movement breaks, phonics games and real-world math. I keep parents close, because young learners do best when home and class work together.',
    tutoring: { rate: 40, lengths: [30, 45], availability: ['Mon–Thu 3–6 PM MT', 'Sat 9 AM–12 PM MT'] },
    classes: [
      { id: 'g2-reading', courseId: 'g2-ela', format: 'live', schedule: 'Mon, Wed, Fri · 9:00–9:40 AM MT', starts: '2027-01-11', size: 10, enrolled: 7, deadline: { policy: 'flexible' }, parent: { level: 'contract', terms: ['Read with your child for 15 minutes, five nights a week, and log it.', 'Help your child join each live class on time with a working microphone.', 'Reply to my weekly update within three days.'] }, ai: 'off' },
      { id: 'g4-math', courseId: 'g4-math', format: 'hybrid', schedule: 'Tue & Thu · 10:00–10:45 AM MT', starts: '2027-01-12', size: 14, enrolled: 9, deadline: { policy: 'grace', days: 3, penalty: 5 }, parent: { level: 'updates' }, ai: 'hints' },
    ],
  },
  {
    id: 'marcus-bell', name: 'Marcus Bell', headline: 'Middle and high school math, from fractions to the quadratic formula',
    location: 'Atlanta, Georgia', tz: 'ET', years: 9, languages: ['English'],
    credentials: ['Certified math teacher (grades 6–12)', 'B.S., Mathematics'],
    subjects: ['math'], levels: ['middle', 'high'],
    bio: 'Former engineer turned math teacher. I teach students why the math works, not just the steps, so it sticks.',
    style: 'Every class starts with a five-minute warm-up and ends with an exit ticket. Firm deadlines, because math builds on itself, but I always have office hours for anyone who\'s stuck.',
    tutoring: { rate: 55, lengths: [30, 60], availability: ['Mon–Fri 6–9 PM ET', 'Sun 1–5 PM ET'] },
    classes: [
      { id: 'algebra-1-spring', courseId: 'algebra-1', format: 'live', schedule: 'Mon, Wed, Fri · 4:00–4:50 PM ET', starts: '2027-01-11', size: 20, enrolled: 17, deadline: { policy: 'strict' }, parent: { level: 'updates' }, ai: 'hints' },
      { id: 'g7-math', courseId: 'g7-math', format: 'live', schedule: 'Tue & Thu · 4:00–5:00 PM ET', starts: '2027-01-12', size: 16, enrolled: 16, deadline: { policy: 'grace', days: 2, penalty: 10 }, parent: { level: 'meetings' }, ai: 'hints' },
    ],
  },
  {
    id: 'priya-natarajan', name: 'Priya Natarajan', headline: 'Biology and chemistry with real labs you can do at home',
    location: 'Columbus, Ohio', tz: 'ET', years: 14, languages: ['English', 'Tamil'],
    credentials: ['Certified science teacher (grades 7–12, life and physical science)', 'M.S., Biology'],
    subjects: ['science', 'health'], levels: ['high', 'electives'],
    bio: 'Fourteen years teaching high school science and coaching Science Olympiad. I design kitchen-safe labs so students do real science, not just read about it.',
    style: 'Inquiry first: students predict, test and explain. Lab reports have firm due dates; everything else has a short grace period.',
    tutoring: { rate: 60, lengths: [45, 60], availability: ['Tue & Thu 7–9 PM ET', 'Sat 10 AM–3 PM ET'] },
    classes: [
      { id: 'biology-spring', courseId: 'biology', format: 'hybrid', schedule: 'Tue & Thu · 1:00–1:50 PM ET', starts: '2027-01-12', size: 18, enrolled: 11, deadline: { policy: 'grace', days: 2, penalty: 10 }, parent: { level: 'none' }, ai: 'on' },
      { id: 'anatomy-spring', courseId: 'anatomy', format: 'live', schedule: 'Wed · 6:00–7:30 PM ET', starts: '2027-01-13', size: 12, enrolled: 5, deadline: { policy: 'grace', days: 2, penalty: 10 }, parent: { level: 'none' }, ai: 'on' },
    ],
  },
  {
    id: 'daniel-okafor', name: 'Daniel Okafor', headline: 'High school English: write with confidence, read with purpose',
    location: 'Houston, Texas', tz: 'CT', years: 11, languages: ['English'],
    credentials: ['Certified English language arts teacher (grades 7–12)', 'M.A., English Literature'],
    subjects: ['ela'], levels: ['middle', 'high'],
    bio: 'I\'ve helped hundreds of students go from "I hate writing" to proud of their essays. Former newspaper editor.',
    style: 'Small classes so every student gets feedback on every draft. Writing workshops, Socratic seminars and lots of choice in what you read.',
    tutoring: { rate: 50, lengths: [30, 60], availability: ['Mon, Wed 5–8 PM CT', 'Sun 2–6 PM CT'] },
    classes: [
      { id: 'english-9-spring', courseId: 'english-9', format: 'live', schedule: 'Mon & Wed · 2:00–3:00 PM CT', starts: '2027-01-11', size: 8, enrolled: 3, deadline: { policy: 'grace', days: 3, penalty: 5 }, parent: { level: 'updates' }, ai: 'hints' },
      { id: 'english-11-spring', courseId: 'english-11', format: 'hybrid', schedule: 'Thu · 3:00–4:00 PM CT', starts: '2027-01-14', size: 12, enrolled: 8, deadline: { policy: 'flexible' }, parent: { level: 'none' }, ai: 'hints' },
    ],
  },
  {
    id: 'grace-whitfield', name: 'Grace Whitfield', headline: 'History and civics that connect the past to today\'s headlines',
    location: 'Richmond, Virginia', tz: 'ET', years: 16, languages: ['English'],
    credentials: ['Certified history and social science teacher (grades 6–12)', 'Former mock trial coach'],
    subjects: ['social', 'law'], levels: ['middle', 'high', 'electives'],
    bio: 'Sixteen years teaching U.S. history and government, and nine years coaching a state-champion mock trial team.',
    style: 'Primary sources, debates and mock trials. Parents sign a short contract for my law class because we discuss mature real cases.',
    tutoring: { rate: 45, lengths: [30, 60], availability: ['Mon–Thu 4–7 PM ET'] },
    classes: [
      { id: 'us-history-spring', courseId: 'us-history', format: 'live', schedule: 'Mon, Wed, Fri · 11:00–11:50 AM ET', starts: '2027-01-11', size: 24, enrolled: 14, deadline: { policy: 'grace', days: 2, penalty: 10 }, parent: { level: 'none' }, ai: 'on' },
      { id: 'us-law-spring', courseId: 'us-law', format: 'live', schedule: 'Tue & Thu · 3:00–4:00 PM ET', starts: '2027-01-12', size: 15, enrolled: 9, deadline: { policy: 'strict' }, parent: { level: 'contract', terms: ['I understand the class discusses real court cases that may involve crime and violence.', 'I will review the reading list with my student at the start of each unit.', 'I will contact the teacher if any topic is a concern for our family.'] }, ai: 'hints' },
    ],
  },
  {
    id: 'sofia-ramirez', name: 'Sofía Ramírez', headline: 'Spanish taught the way you\'ll actually use it',
    location: 'San Antonio, Texas', tz: 'CT', years: 7, languages: ['Spanish', 'English'],
    credentials: ['Certified Spanish teacher (K–12)', 'Native speaker'],
    subjects: ['arts'], levels: ['high', 'middle'],
    bio: 'I grew up between Monterrey and San Antonio. My classes are conversation-first, with music, food and culture in every unit.',
    style: '80% Spanish in class from week three. Speaking practice in small breakout groups every session.',
    tutoring: { rate: 35, lengths: [30, 60], availability: ['Mon–Fri 7–9 AM CT', 'Sat 9 AM–1 PM CT'] },
    classes: [
      { id: 'spanish-1-spring', courseId: 'spanish-1', format: 'live', schedule: 'Mon, Wed, Fri · 5:00–5:45 PM CT', starts: '2027-01-11', size: 12, enrolled: 10, deadline: { policy: 'flexible' }, parent: { level: 'none' }, ai: 'on' },
    ],
  },
  {
    id: 'kevin-tran', name: 'Kevin Tran', headline: 'Learn to build real websites and apps',
    location: 'Seattle, Washington', tz: 'PT', years: 6, languages: ['English', 'Vietnamese'],
    credentials: ['Certified computer science teacher (grades 6–12)', 'Former front-end developer'],
    subjects: ['coding'], levels: ['electives', 'high'],
    bio: 'I spent five years building websites professionally before teaching. Students leave my class with a portfolio, not just a grade.',
    style: 'Project-based. Every unit ends in something you can show off. Self-paced, with live office hours three times a week.',
    tutoring: { rate: 65, lengths: [60], availability: ['Tue–Thu 6–9 PM PT'] },
    classes: [
      { id: 'web-dev-spring', courseId: 'web-development', format: 'selfpaced', schedule: 'Office hours Mon, Wed, Fri · 4:00–5:00 PM PT', starts: '2027-01-11', size: 30, enrolled: 21, deadline: { policy: 'flexible' }, parent: { level: 'none' }, ai: 'on' },
    ],
  },
  {
    id: 'aisha-coleman', name: 'Aisha Coleman', headline: 'SAT and ACT coach: strategy, pacing and confidence',
    location: 'Chicago, Illinois', tz: 'CT', years: 10, languages: ['English'],
    credentials: ['Certified math and English teacher (grades 9–12)', 'Ten years of SAT and ACT coaching'],
    subjects: ['test-prep', 'math', 'ela'], levels: ['test-prep', 'high'],
    bio: 'I coach students to their target score with a plan built around their own practice-test data.',
    style: 'Weekly timed practice, an error log for every student, and a parent meeting at the start and end of the course.',
    tutoring: { rate: 85, lengths: [60, 90], availability: ['Mon–Thu 5–9 PM CT', 'Sat 9 AM–5 PM CT'] },
    classes: [
      { id: 'sat-spring', courseId: 'sat-prep', format: 'hybrid', schedule: 'Sat · 10:00 AM–12:00 PM CT', starts: '2027-01-16', size: 15, enrolled: 12, deadline: { policy: 'strict' }, parent: { level: 'meetings' }, ai: 'on' },
      { id: 'act-spring', courseId: 'act-prep', format: 'hybrid', schedule: 'Sun · 1:00–3:00 PM CT', starts: '2027-01-17', size: 15, enrolled: 6, deadline: { policy: 'strict' }, parent: { level: 'meetings' }, ai: 'on' },
    ],
  },
];

const samples = SAMPLES.map(t => ({ ...t, sample: true }));

/* ───────── lookups ───────── */

let drafts = [];
export function setDraftTeachers(list) {
  drafts = list;
}

export const allTeachers = () => [...drafts, ...(CLASSROOM.showSamples ? samples : [])];
export const findTeacher = id => allTeachers().find(t => t.id === id);
export const findClass = (teacher, classId) => teacher?.classes.find(k => k.id === classId);
export const seatsLeft = k => Math.max(0, k.size - (k.enrolled || 0));

// Every class taught for a course, with its teacher.
export const classesForCourse = courseId =>
  allTeachers().flatMap(t => t.classes.filter(k => k.courseId === courseId).map(k => ({ teacher: t, klass: k })));

export const initials = name => name.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();

export function money(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: CLASSROOM.currency, maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
}
