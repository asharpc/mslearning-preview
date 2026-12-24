import { useStore } from '../store.jsx';
import { ResourceChapters } from './Resources.jsx';
import { topicsFor } from '../syllabus.js';
import { SideMenu } from '../Navigation.jsx';
import { Bar, LinkRow, ProfileButton, SubjectArt } from '../ui.jsx';

export default function Learn() {
  const { current, premium, resourcesOnly, learnTab, set, go, openChapter } = useStore();
  const showPdfs = resourcesOnly || learnTab === 'resources';
  return (
    <div className="with-rail">
      <SideMenu />
      <div className="scroll home">
        <div className="subject-hero" style={{ background: current.color }}>
          <div className="page-top"><SubjectArt id={current.id} size={92} /><ProfileButton /></div>
          <h1 className="title">{current.name}</h1>
          {showPdfs ? <span>PDFs for every chapter and topic</span> : <><span>{current.pct}% of the syllabus done</span><Bar value={current.pct} /></>}
        </div>
        {!resourcesOnly && (
          <div className="tabs" role="group" aria-label="Material">
            {[['lessons', 'Lessons'], ['resources', 'Resources']].map(([id, name]) => <button key={id} type="button" aria-pressed={id === learnTab} onClick={() => set({ learnTab: id })}>{name}</button>)}
          </div>
        )}
        {showPdfs ? <ResourceChapters key={current.id} /> : <div>
          <h2 className="list-title">Chapters</h2>
          {current.chapters.map((chapter, i) => {
            const topics = topicsFor(current.id, chapter);
            const lessons = topics.reduce((n, t) => n + t.subtopics.length, 0);
            const locked = i > 0 && !premium;
            return <LinkRow key={chapter} title={`${i + 1}. ${chapter}`} detail={`${locked ? 'Premium, ' : ''}${topics.length} topics, ${lessons} lessons`} locked={locked} onClick={() => (locked ? go('access') : openChapter(current.id, i))} />;
          })}
        </div>}
      </div>
    </div>
  );
}
