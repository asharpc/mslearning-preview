import { useState } from 'react';
import { useStore } from '../store.jsx';
import { topicsFor } from '../syllabus.js';
import { Header, Icon } from '../ui.jsx';

const KINDS = [['lesson', 'video', 'Video', 'play'], ['practice', 'quiz', 'Quiz', 'list'], ['notes', 'notes', 'Notes', 'notes']];

export default function Chapter() {
  const { current, path, openLesson, isDone, go } = useStore();
  const chapter = current.chapters[path[0]];
  const topics = topicsFor(current.id, chapter);
  const [open, setOpen] = useState(path[1]);
  return (
    <div className="scroll">
      <Header title={current.name} back={() => go('learn')} />
      <div className="body">
        <div className="chapter-hero" style={{ background: current.color }}><span>Chapter {path[0] + 1}</span><h2 className="title">{chapter}</h2></div>
        <div className="topics">
          {topics.map((topic, t) => (
            <section key={topic.name} className="topic-card">
              <h3><button type="button" aria-expanded={open === t} onClick={() => setOpen(open === t ? -1 : t)}>
                <span className="grow"><b>{topic.name}</b><small>{topic.subtopics.length} lessons</small></span><Icon name={open === t ? 'up' : 'down'} size={20} />
              </button></h3>
              {open === t && topic.subtopics.map((name, s) => (
                <div key={name} className="subtopic">
                  <b>{name}</b>
                  <div className="kinds">
                    {KINDS.map(([screen, kind, label, icon]) => {
                      const done = isDone(kind, [path[0], t, s]);
                      return <button key={kind} type="button" className={done ? 'is-done' : ''} aria-label={`${label}: ${name}${done ? ', done' : ''}`} onClick={() => openLesson(current.id, [path[0], t, s], screen)}><Icon name={done ? 'check' : icon} size={16} weight={2.2} />{label}</button>;
                    })}
                  </div>
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
