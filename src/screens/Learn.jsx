import { useStore } from '../store.jsx';
import { SideMenu } from '../Navigation.jsx';
import { Bar, LinkRow, SubjectArt } from '../ui.jsx';

const DETAIL = {
  Videos: ['18 of 32 min watched', '4 videos', '5 videos', '3 videos'],
  Notes: ['PDF, 14 pages', 'PDF, 9 pages', 'PDF, 11 pages', 'PDF, 16 pages'],
  Practice: ['15 questions', '20 questions', '12 questions', '18 questions'],
};

export function ChapterRow({ index, tab = 'Videos' }) {
  const { current, premium, go, openLesson } = useStore();
  const chapter = current.chapters[index];
  const locked = index > 0 && !premium;
  const open = () => {
    if (locked) go('access');
    else if (tab === 'Practice' && current.id === 'phys' && index === 0) go('practice');
    else openLesson(current.id, chapter);
  };
  return <LinkRow title={tab === 'Notes' ? `${chapter} notes` : chapter} detail={(locked ? 'Premium, ' : '') + DETAIL[tab][index]} locked={locked} onClick={open} />;
}

export default function Learn() {
  const { current, tab, set } = useStore();
  return (
    <div className="with-rail">
      <SideMenu />
      <div className="scroll home">
        <div className="subject-hero" style={{ background: current.color }}>
          <SubjectArt id={current.id} size={92} />
          <h1 className="title">{current.name}</h1>
          <span>{current.pct}% of the syllabus done</span>
          <Bar value={current.pct} />
        </div>
        <div className="tabs" role="group" aria-label="Material">
          {Object.keys(DETAIL).map((name) => <button key={name} type="button" aria-pressed={name === tab} onClick={() => set({ tab: name })}>{name}</button>)}
        </div>
        <div>{current.chapters.map((c, i) => <ChapterRow key={c} index={i} tab={tab} />)}</div>
      </div>
    </div>
  );
}
