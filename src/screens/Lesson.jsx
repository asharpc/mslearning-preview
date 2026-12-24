import { SAMPLE_HLS } from '../branding.js';
import { useStore } from '../store.jsx';
import { topicsFor } from '../syllabus.js';
import { Header, Icon, LinkRow } from '../ui.jsx';
import VideoPlayer from '../VideoPlayer.jsx';

export default function Lesson() {
  const { current, path, place, keyOf, positions, savePosition, isDone, markDone, openLesson, go } = useStore();
  const { chapter, topic, name } = place(path);
  const key = keyOf(path);
  const lessons = topicsFor(current.id, chapter).flatMap((t, ti) => t.subtopics.map((sub, si) => ({ name: sub, topic: t.name, path: [path[0], ti, si] })));
  const here = lessons.findIndex((l) => l.path.join() === path.join());
  const upNext = lessons.slice(here + 1, here + 3);
  return (
    <div className="scroll">
      <Header title={chapter} back={() => go('chapter')} />
      <div className="body">
        <VideoPlayer src={SAMPLE_HLS} title={name} subject={current} startAt={positions[key] || 0}
          onPosition={(s) => savePosition(key, s)} onDone={() => { if (!isDone('video', path)) markDone('video', path); }} />
        <div className="stack"><h2 className="title">{name}</h2><span className="muted">{topic}</span></div>
        <div className="lesson-actions">
          <button type="button" onClick={() => openLesson(current.id, path, 'notes')}><Icon name="notes" />Notes</button>
          <button type="button" onClick={() => openLesson(current.id, path, 'practice')}><Icon name="list" />Quiz</button>
          <button type="button" onClick={() => go('doubts')}><Icon name="doubts" />Ask doubt</button>
        </div>
        {upNext.length > 0 && <div><h2 className="list-title">Up next</h2>{upNext.map((l) => <LinkRow key={l.path.join()} title={l.name} detail={`${l.topic}, video`} onClick={() => openLesson(current.id, l.path)} />)}</div>}
      </div>
    </div>
  );
}
