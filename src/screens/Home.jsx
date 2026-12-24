import { TODAY, formatMinutes, leaderboard, minutesByDay, ordinal } from '../data.js';
import { useStore } from '../store.jsx';
import { SideMenu } from '../Navigation.jsx';
import Banners from '../Banners.jsx';
import { ResourceSubjects } from './Resources.jsx';
import { LiveList } from './Live.jsx';
import { Bar, Icon, SubjectArt, ProfileButton, SubjectTile, TaskRow } from '../ui.jsx';

const Empty = ({ children }) => <p className="empty">{children}</p>;

function Schedule() {
  const { tasks, inSubject, go } = useStore();
  const today = tasks.filter((t) => t.day === TODAY && inSubject(t));
  return (
    <>
      <div className="section-head"><h2>Today’s plan</h2><button type="button" className="text-link" onClick={() => go('plan')}>Open plan</button></div>
      {today.length ? today.map((t) => <TaskRow key={t.id} task={t} />) : <Empty>Nothing planned for this subject today.</Empty>}
    </>
  );
}

function Pending() {
  const { tasks, inSubject } = useStore();
  const pending = tasks.filter((t) => t.day < TODAY && !t.done && inSubject(t));
  return (
    <>
      <div className="section-head"><h2>Pending from earlier</h2><span className="count">{pending.length}</span></div>
      {pending.length ? pending.map((t) => <TaskRow key={t.id} task={t} />) : <Empty>All caught up. Nothing is waiting.</Empty>}
    </>
  );
}

function Continue() {
  const { current, openLesson, lastPath, place, positions, keyOf } = useStore();
  const path = lastPath(current.id);
  const { chapter, name } = place(path);
  const minutes = Math.min(10, Math.floor((positions[keyOf(path)] || 0) / 60));
  return (
    <button type="button" className="continue" style={{ background: current.color }} onClick={() => openLesson(current.id, path)}>
      <span className="stack"><small>Continue learning, {chapter}</small><b>{name}</b></span>
      <span className="row"><span className="round dark"><Icon name="play" size={20} /></span><span className="grow stack"><small>{minutes ? `${minutes} of 10 min` : 'Video, 10 min'}</small><Bar value={minutes * 10} /></span></span>
    </button>
  );
}

function Subjects() {
  const { subjects, subject, go } = useStore();
  const shown = subject === 'all' ? subjects : subjects.filter((s) => s.id === subject);
  return (
    <div className="subject-grid">
      {shown.map((s) => (
        <button key={s.id} type="button" style={{ background: s.color }} onClick={() => go('learn', { subject: s.id })}>
          <SubjectArt id={s.id} size={50} />
          <span className="stack"><b>{s.name}</b><small>{s.videos} videos</small><small>{s.notes} notes</small><small><strong>{s.pct}% done</strong></small></span>
        </button>
      ))}
    </div>
  );
}

/** All subjects: one bar for each subject. One subject picked in the left menu: one bar for each day. */
function StudyTime() {
  const { subjects, subject, set } = useStore();
  const one = subjects.find((s) => s.id === subject);
  const total = one ? one.min : subjects.reduce((sum, s) => sum + s.min, 0);
  const days = one && minutesByDay(one.min);
  const top = one ? Math.max(...days.map((d) => d.min)) * 1.15 : 240;
  return (
    <div className="study-time">
      <div className="section-head">
        <div className="stack"><small>{one ? `${one.name}, this week` : 'Study time this week'}</small><b>{formatMinutes(total)}</b></div>
        {one && <button type="button" className="text-link" onClick={() => set({ subject: 'all' })}>All subjects</button>}
      </div>
      {one ? (
        <div className="bars by-day">
          {days.map((d) => (
            <div key={d.n}><div className="hatch"><div style={{ height: `${(d.min / top) * 100}%`, background: one.deep }} /></div><strong>{d.n > TODAY ? '–' : `${d.min}m`}</strong><span>{d.name}</span></div>
          ))}
        </div>
      ) : (
        <div className="bars">
          {subjects.map((s) => (
            <button key={s.id} type="button" aria-label={`${s.name}, ${formatMinutes(s.min)}. See each day`} onClick={() => set({ subject: s.id })}>
              <div className="hatch"><div style={{ height: `${(s.min / top) * 100}%`, background: s.deep }}><SubjectArt id={s.id} size={28} /></div></div>
              <strong>{formatMinutes(s.min)}</strong><span>{s.short}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const Streak = () => (
  <div className="streak"><strong>12</strong><span className="grow"><b>day streak</b><small>Study today to make it 13</small></span></div>
);

function Notes() {
  const { subjects, subject, openLesson } = useStore();
  const shown = subject === 'all' ? [subjects[1], subjects.at(-1), subjects[0]] : subjects.filter((s) => s.id === subject);
  return (
    <>
      <h2>Recent notes</h2>
      {shown.map((s) => (
        <button key={s.id} type="button" className="task" onClick={() => openLesson(s.id, [0, 0, 0], 'notes')}>
          <SubjectTile id={s.id} /><span className="grow"><b>{s.chapters[0]} notes</b><small>{s.name}, PDF</small></span>
        </button>
      ))}
    </>
  );
}

const Live = () => <LiveList short />;

function Rank() {
  const { done, go } = useStore();
  const me = leaderboard('all', done).find((x) => x.me);
  return (
    <button type="button" className="rank-card" onClick={() => go('ranks')}>
      <span><strong>{me.coins}</strong><small>coins</small></span><span><strong>{ordinal(me.rank)}</strong><small>in your batch</small></span><Icon name="next" size={20} />
    </button>
  );
}

const Resources = () => <><h2>PDF resources</h2><ResourceSubjects /></>;

const PARTS = { live: Live, resources: Resources, rank: Rank, schedule: Schedule, pending: Pending, cont: Continue, subjects: Subjects, time: StudyTime, streak: Streak, notes: Notes };

function useHeadline() {
  const { view, resourcesOnly, todo, inSubject, subject, subjects, current } = useStore();
  const where = subject === 'all' ? '' : ` in ${current.name}`;
  if (resourcesOnly) return subject === 'all' ? 'Your PDF resources' : `${current.name} PDFs`;
  if (view === 'subjects') return subject === 'all' ? 'What will you study?' : current.name;
  if (view === 'progress') {
    const pct = subject === 'all' ? Math.round(subjects.reduce((sum, s) => sum + s.pct, 0) / subjects.length) : current.pct;
    return `${pct}% of the syllabus done${where}`;
  }
  const left = todo.filter(inSubject).length;
  return left ? `${left} ${left === 1 ? 'task' : 'tasks'} left today${where}` : `All done for today${where}`;
}

export default function Home() {
  const { course, premium, resourcesOnly, planName, sections, go } = useStore();
  return (
    <div className="with-rail">
      <SideMenu allowAll />
      <div className="scroll home">
        <header className="home-top">
          <button type="button" className="course-pick" aria-label={`Change course, now ${course.name}`} onClick={() => go('courses')}>{course.short}<Icon name="down" size={18} /></button>
          <button type="button" className={`plan-tag${premium ? ' is-premium' : ''}`} onClick={() => go('access')}>{planName}</button>
          <ProfileButton />
        </header>
        <h1 className="title">{useHeadline()}</h1>
        {!premium && !resourcesOnly && <button type="button" className="free-note" onClick={() => go('access')}><Icon name="lock" size={20} /><span>{planName === 'Expired' ? 'Your subscription has ended. First chapters are still open' : 'Free plan: first chapter of each subject is open'}</span></button>}
        <Banners />
        {resourcesOnly ? <section><ResourceSubjects /></section> : sections.filter((s) => s.on).map(({ id }) => { const Part = PARTS[id]; return <section key={id}><Part /></section>; })}
      </div>
    </div>
  );
}
