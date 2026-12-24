import { useState } from 'react';
import { useStore } from '../store.jsx';
import { Bar, Header, Icon, SubjectArt } from '../ui.jsx';
import { ChapterRow } from './Learn.jsx';

export default function Lesson() {
  const { current, lesson, go } = useStore();
  const [playing, setPlaying] = useState(false);
  const title = current.chapters.includes(lesson) ? lesson : current.chapters[0];
  const upNext = current.chapters.map((c, i) => i).filter((i) => current.chapters[i] !== title).slice(0, 2);
  return (
    <div className="scroll">
      <Header title={current.name} back={() => go('learn')} />
      <div className="body">
        <div className="video" style={{ background: current.color }}>
          <SubjectArt id={current.id} size={250} />
          <div className="player">
            <button type="button" className="round white" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)}><Icon name={playing ? 'pause' : 'play'} size={20} weight={2.6} /></button>
            <Bar value={56} className="grow" /><small>18:04 / 32:10</small>
          </div>
        </div>
        <div className="stack"><h2 className="title">{title}</h2><span className="muted">Continues from where you stopped</span></div>
        <div className="lesson-actions">
          <button type="button" onClick={() => go('learn', { tab: 'Notes' })}><Icon name="notes" />Notes</button>
          <button type="button" onClick={() => go('practice', { subject: 'phys' })}><Icon name="list" />Practice</button>
          <button type="button" onClick={() => go('doubts')}><Icon name="doubts" />Ask doubt</button>
        </div>
        <div><h2 className="list-title">Up next</h2>{upNext.map((i) => <ChapterRow key={i} index={i} />)}</div>
      </div>
    </div>
  );
}
