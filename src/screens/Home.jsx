import { TODAY, formatMinutes } from '../data.js';
import { useStore } from '../store.jsx';
import { SideMenu } from '../Navigation.jsx';
import { Bar, Icon, SubjectArt, SubjectTile, TaskRow } from '../ui.jsx';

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
  const { current, openLesson } = useStore();
  return (
    <button type="button" className="continue" style={{ background: current.color }} onClick={() => openLesson(current.id, current.chapters[0])}>
      <span className="stack"><small>Continue learning</small><b>{current.chapters[0]}</b></span>
      <span className="row"><span className="round dark"><Icon name="play" size={20} /></span><span className="grow stack"><small>18 of 32 min</small><Bar value={56} /></span></span>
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

function StudyTime() {
  const { subjects } = useStore();
  const goal = 240;
  return (
    <div className="study-time">
      <div className="stack"><small>Study time this week</small><b>{formatMinutes(subjects.reduce((sum, s) => sum + s.min, 0))}</b></div>
      <div className="bars">
        {subjects.map((s) => (
          <div key={s.id}>
            <div className="hatch"><div style={{ height: `${(s.min / goal) * 100}%`, background: s.deep }}><SubjectArt id={s.id} size={28} /></div></div>
            <strong>{formatMinutes(s.min)}</strong><span>{s.short}</span>
          </div>
        ))}
      </div>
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
        <button key={s.id} type="button" className="task" onClick={() => openLesson(s.id, s.chapters[0])}>
          <SubjectTile id={s.id} /><span className="grow"><b>{s.chapters[0]} notes</b><small>{s.name}, PDF</small></span>
        </button>
      ))}
    </>
  );
}

const PARTS = { schedule: Schedule, pending: Pending, cont: Continue, subjects: Subjects, time: StudyTime, streak: Streak, notes: Notes };

function useHeadline() {
  const { view, todo, inSubject, subject, subjects, current } = useStore();
  const where = subject === 'all' ? '' : ` in ${current.name}`;
  if (view === 'subjects') return subject === 'all' ? 'What will you study?' : current.name;
  if (view === 'progress') {
    const pct = subject === 'all' ? Math.round(subjects.reduce((sum, s) => sum + s.pct, 0) / subjects.length) : current.pct;
    return `${pct}% of the syllabus done${where}`;
  }
  const left = todo.filter(inSubject).length;
  return left ? `${left} ${left === 1 ? 'task' : 'tasks'} left today${where}` : `All done for today${where}`;
}

export default function Home() {
  const { course, premium, sections, go } = useStore();
  return (
    <div className="with-rail">
      <SideMenu allowAll />
      <div className="scroll home">
        <header className="home-top">
          <button type="button" className="course-pick" aria-label={`Change course, now ${course.name}`} onClick={() => go('courses')}>{course.short}<Icon name="down" size={18} /></button>
          <button type="button" className={`plan-tag${premium ? ' is-premium' : ''}`} onClick={() => go('access')}>{premium ? 'Premium' : 'Free'}</button>
          <button type="button" className="round" aria-label="Change home view" onClick={() => go('homeView')}><Icon name="adjust" /></button>
        </header>
        <h1 className="title">{useHeadline()}</h1>
        {!premium && <button type="button" className="free-note" onClick={() => go('access')}><Icon name="lock" size={20} /><span>Free plan: first chapter of each subject is open</span></button>}
        {sections.filter((s) => s.on).map(({ id }) => { const Part = PARTS[id]; return <section key={id}><Part /></section>; })}
      </div>
    </div>
  );
}
