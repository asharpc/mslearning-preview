import { useEffect } from 'react';
import { useStore } from '../store.jsx';
import { pointsFor } from '../syllabus.js';
import { AskButton, Header } from '../ui.jsx';

export default function Notes() {
  const { current, path, place, markDone, openLesson, askAbout, goBack } = useStore();
  const { chapter, topic, name } = place(path);
  const points = pointsFor(chapter);
  useEffect(() => { markDone('notes', path); }, []);
  return (
    <div className="scroll">
      <Header title="Notes" back={() => goBack('chapter')} />
      <div className="body fill">
        <div className="chapter-hero" style={{ background: current.color }}><span>{chapter}, {topic}</span><h2 className="title">{name}</h2></div>
        <article className="note has-ask"><AskButton onClick={() => askAbout({ type: 'notes', subject: current.id, title: name, detail: `${chapter}, ${topic}`, path })} /><h3>Key points</h3>{points.length ? <ul>{points.map((x) => <li key={x}>{x}</li>)}</ul> : <p>Notes for this lesson will show here.</p>}</article>
        <button type="button" className="pill bottom" onClick={() => openLesson(current.id, path, 'practice')}>Take the quiz</button>
      </div>
    </div>
  );
}
