// Sample content. Check chapter names against the current syllabus before launch.
export const SUBJECTS = {
  all: { name: 'All subjects', short: 'All', color: '#17151F', fill: 'M10 10h11v11H10z', line: 'M10 10h11v11H10zM27 10h11v11H27zM10 27h11v11H10zM27 27h11v11H27z' },
  phys: { name: 'Physics', short: 'Physics', color: '#C9B8F5', deep: '#8F78DE', pct: 68, videos: 42, notes: 18, min: 194, fill: 'M24 19a5 5 0 1 0 0 10 5 5 0 0 0 0-10z', line: 'M7 24c0-5 8-9 17-9s17 4 17 9-8 9-17 9-17-4-17-9zM24 7c5 0 9 8 9 17s-4 17-9 17-9-8-9-17 4-17 9-17zM24 19a5 5 0 1 0 0 10 5 5 0 0 0 0-10z' },
  chem: { name: 'Chemistry', short: 'Chem', color: '#FFD0A1', deep: '#FFB45E', pct: 54, videos: 36, notes: 15, min: 139, fill: 'M15.5 29h17l5 8a3 3 0 0 1-2.5 4H13a3 3 0 0 1-2.5-4z', line: 'M19 8h10M21 8v11L10 37a3 3 0 0 0 3 4h22a3 3 0 0 0 3-4L27 19V8' },
  math: { name: 'Maths', short: 'Maths', color: '#FFB3DC', deep: '#F56DBB', pct: 72, videos: 48, notes: 20, min: 205, fill: 'M9 39V9l30 30z', line: 'M9 39V9l30 30zM17 31v-7l7 7z' },
  bio: { name: 'Biology', short: 'Biology', color: '#D9EC7C', deep: '#B9D43F', pct: 46, videos: 39, notes: 22, min: 98, fill: 'M11 38C8 20 18 9 39 9c1 20-9 32-28 29z', line: 'M11 38C8 20 18 9 39 9c1 20-9 32-28 29zM8 42c5-11 11-18 20-23' }
};
export const PRESET = { today: ['live', 'schedule', 'pending', 'cont', 'resources'], subjects: ['subjects', 'resources', 'live', 'cont', 'notes'], progress: ['time', 'rank', 'live', 'pending', 'streak'] };
export const SECTIONS = { live: 'Live classes', resources: 'PDF resources', schedule: 'Today’s plan', pending: 'Pending tasks', cont: 'Continue learning', subjects: 'Subjects', time: 'Study time', rank: 'Coins and rank', streak: 'Streak', notes: 'Recent notes' };
export const COURSES = {
  sslc: { name: 'Kerala SSLC', short: 'SSLC', about: 'Class 10, state syllabus', color: '#D9EC7C', keys: ['phys', 'chem', 'math', 'bio'], ch: { phys: ['Effects of electric current', 'Magnetic effect', 'Reflection of light', 'Refraction of light'], chem: ['Periodic table', 'Gas laws and mole concept', 'Reactivity series', 'Production of metals'], math: ['Arithmetic sequences', 'Circles', 'Trigonometry', 'Coordinates'], bio: ['Nervous system', 'Hormones', 'Immunity', 'Genetics'] } },
  plus2: { name: 'Kerala Plus Two', short: 'Plus Two', about: 'Class 12 Science, state syllabus', color: '#C9B8F5', keys: ['phys', 'chem', 'math', 'bio'], ch: { phys: ['Electrostatics', 'Current electricity', 'Magnetism', 'Wave optics'], chem: ['Solutions', 'Electrochemistry', 'Chemical kinetics', 'Haloalkanes'], math: ['Matrices', 'Integration', 'Vector algebra', 'Probability'], bio: ['Genetics', 'Evolution', 'Biotechnology', 'Ecosystem'] } },
  neet: { name: 'NEET', short: 'NEET', about: 'Medical entrance', color: '#FFB3DC', keys: ['phys', 'chem', 'bio'], ch: { phys: ['Electrostatics', 'Laws of motion', 'Current electricity', 'Optics'], chem: ['Chemical bonding', 'Periodic table', 'Solutions', 'Hydrocarbons'], bio: ['Cell division', 'Plant tissue', 'Genetics', 'Human physiology'] } },
  jee: { name: 'JEE', short: 'JEE', about: 'Engineering entrance', color: '#FFD0A1', keys: ['phys', 'chem', 'math'], ch: { phys: ['Electrostatics', 'Laws of motion', 'Current electricity', 'Optics'], chem: ['Chemical bonding', 'Thermodynamics', 'Solutions', 'Hydrocarbons'], math: ['Integration', 'Limits', 'Matrices', 'Probability'] } }
};
export const tasksFor = (c) => {
  const k = COURSES[c].keys, m = k[2], z = k[k.length - 1], ch = COURSES[c].ch;
  return [
    [1, 24, '7:00 AM', 'Revise: ' + ch.phys[0], 'phys', '25 min', true],
    [2, 24, '4:30 PM', ch.chem[0] + ', part 2', 'chem', 'video, 32 min', false],
    [3, 24, '5:30 PM', 'Live class: ' + ch[m][1], m, 'live, 1 hour', false, true],
    [4, 24, '8:00 PM', ch.phys[0] + ' practice', 'phys', '15 questions', false],
    [5, 23, 'Wed 23', ch[m][0] + ', part 1', m, 'video, 28 min', false],
    [6, 22, 'Tue 22', ch.chem[0] + ' quiz', 'chem', '10 questions', false],
    [7, 21, 'Mon 21', ch[z][0] + ' notes', z, '12 pages', true],
    [8, 25, '10:00 AM', 'Physics mock exam', 'phys', '1 hour', false, true],
    [9, 25, '4:00 PM', ch.phys[0] + ' notes', 'phys', '14 pages', false],
    [10, 26, '9:00 AM', ch[z][0] + ', part 1', z, 'video, 26 min', false],
    [11, 26, '5:30 PM', 'Live class: ' + ch.chem[1], 'chem', 'live, 1 hour', false, true],
    [12, 27, '11:00 AM', 'Weekly revision', m, '45 min', false]
  ].map((t) => ({ id: t[0], day: t[1], time: t[2], title: t[3], s: t[4], kind: t[5], done: t[6], pro: !!t[7] }));
};
export const TODAY = 24;
export const DAYS = [['Mon', 21, 'Monday'], ['Tue', 22, 'Tuesday'], ['Wed', 23, 'Wednesday'], ['Thu', 24, 'Today'], ['Fri', 25, 'Friday'], ['Sat', 26, 'Saturday'], ['Sun', 27, 'Sunday']];
export const ICON = { home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', plan: 'M5 6h14v14H5zM5 10h14M9 3v5M15 3v5', learn: 'M12 7c-2-2-5-2-8-2v13c3 0 6 0 8 2 2-2 5-2 8-2V5c-3 0-6 0-8 2zM12 7v13', doubts: 'M4 5h16v11H11l-4 4v-4H4z', me: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM5 20c0-4 3-6 7-6s7 2 7 6' };
export const MINI = {
  today: ['M10 26h70v18H10z', 'M10 48h70v18H10z', '', 'M10 70h70v24H10z'],
  subjects: ['M10 26h33v32H10z', 'M47 26h33v32H47z', 'M10 62h33v32H10z', 'M47 62h33v32H47z'],
  progress: ['M10 42h15v52H10z', 'M28 58h15v36H28z', 'M46 34h15v60H46z', 'M64 66h15v28H64z']
};
export const buildSections = (view) => PRESET[view].map((id) => ({ id, on: true })).concat(Object.keys(SECTIONS).filter((id) => !PRESET[view].includes(id)).map((id) => ({ id, on: false })));
export const formatMinutes = (m) => Math.floor(m / 60) + 'h ' + (m % 60) + 'm';

export const livesFor = (c) => {
  const { keys, ch } = COURSES[c];
  const m = keys[2], z = keys[keys.length - 1];
  return [
    { id: 1, status: 'live', s: m, title: ch[m][1], when: 'Started 5:30 PM', pro: true },
    { id: 2, status: 'upcoming', s: 'phys', title: ch.phys[1], when: 'Tomorrow, 5:30 PM', pro: true },
    { id: 3, status: 'upcoming', s: 'chem', title: ch.chem[1], when: 'Sat 26 Dec, 5:30 PM', pro: true },
    { id: 4, status: 'upcoming', s: z, title: ch[z][0] + ' doubts', when: 'Sun 27 Dec, 10:00 AM', pro: false },
    { id: 5, status: 'past', s: 'phys', title: ch.phys[0], when: 'Wed 23 Dec, 1 hour', pro: false },
    { id: 6, status: 'past', s: 'chem', title: ch.chem[0], when: 'Mon 21 Dec, 1 hour', pro: true },
    { id: 7, status: 'past', s: z, title: ch[z][0], when: 'Sat 19 Dec, 1 hour', pro: true },
  ];
};

export const FEE = { total: 48000, first: 12000, later: 9000, resources: 3000 };
export const rupees = (n) => '₹' + n.toLocaleString('en-IN');

/** paid: 'active' or 'expired' for the full course. resources: true when the PDF pack is open. Past courses are always listed. */
export function subscriptionsFor(paid, resources) {
  const own = Object.entries(paid).filter(([, status]) => status).map(([id, status]) => {
    const active = status === 'active';
    return {
      id, status, name: COURSES[id].name, amount: FEE.total,
      period: active ? 'Until 31 March 2027' : 'Ended 20 December 2026',
      payments: [
        { date: active ? '24 December 2026' : '20 September 2026', amount: FEE.first, paid: true },
        ...(active ? ['10 January 2027', '1 February 2027', '20 February 2027', '15 March 2027'] : []).map((date) => ({ date, amount: FEE.later, paid: false })),
      ],
    };
  });
  const packs = Object.keys(resources).filter((id) => resources[id]).map((id) => ({
    id: `${id}-resources`, status: 'active', name: `${COURSES[id].name} resources`, amount: FEE.resources, period: 'Until 31 March 2027',
    payments: [{ date: '24 December 2026', amount: FEE.resources, paid: true }],
  }));
  const past = {
    id: 'foundation', status: 'expired', name: 'Foundation course', amount: 18000, period: 'Ended 31 March 2026',
    payments: [{ date: '2 June 2025', amount: 9000, paid: true }, { date: '1 September 2025', amount: 9000, paid: true }],
  };
  return [...own, ...packs, past].sort((a, b) => (a.status === 'active' ? 0 : 1) - (b.status === 'active' ? 0 : 1))
    .map((s) => ({ ...s, paid: s.payments.filter((p) => p.paid).reduce((sum, p) => sum + p.amount, 0) }));
}

// Coins earned for each finished item, and the sample leaderboard.
export const COINS = { video: 10, quiz: 20, notes: 5 };
const BATCH = {
  week: [['Fathima', 210], ['Arjun', 185], ['Devika', 160], ['Nihal', 145], ['Anjali', 130], ['Rahul', 110], ['Sreya', 95], ['Adil', 70], ['Meera', 55], ['Vishnu', 40]],
  all: [['Fathima', 720], ['Nihal', 655], ['Arjun', 610], ['Sreya', 540], ['Devika', 480], ['Rahul', 415], ['Anjali', 365], ['Adil', 310], ['Meera', 275], ['Vishnu', 230]],
};
const MINE = { week: 85, all: 340 };

export function leaderboard(period, done) {
  const earned = Object.keys(done).reduce((sum, key) => sum + COINS[key.split('.').pop()], 0);
  const list = [...BATCH[period].map(([name, coins]) => ({ name, coins })), { name: 'Aisha', coins: MINE[period] + earned, me: true }];
  return list.sort((a, b) => b.coins - a.coins).map((x, i) => ({ ...x, rank: i + 1 }));
}
export const ordinal = (n) => n + (['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || 'th');

/** Minutes studied on each day of this week for one subject. Friday to Sunday are still to come. */
export function minutesByDay(total) {
  const first = [0.22, 0.31, 0.17].map((share) => Math.round(total * share));
  const today = total - first.reduce((a, b) => a + b, 0);
  return DAYS.map(([name, n], i) => ({ name, n, min: i < 3 ? first[i] : i === 3 ? today : 0 }));
}
