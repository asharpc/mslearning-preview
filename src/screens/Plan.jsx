import { useState } from 'react';
import { DAYS, TODAY } from '../data.js';
import { useStore } from '../store.jsx';
import { Icon, ProfileButton, TaskRow } from '../ui.jsx';

export default function Plan() {
  const { tasks, addTask } = useStore();
  const [day, setDay] = useState(TODAY);
  const [draft, setDraft] = useState('');
  const shown = tasks.filter((t) => t.day === day);
  const submit = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    addTask(draft.trim(), day);
    setDraft('');
  };
  return (
    <div className="scroll plan">
      <header className="page-top"><div className="stack"><small className="muted">December 2026</small><h1 className="title">{DAYS.find((d) => d[1] === day)[2]}, {shown.length} {shown.length === 1 ? 'task' : 'tasks'}</h1></div><ProfileButton /></header>
      <div className="days" role="group" aria-label="Day">
        {DAYS.map(([name, n]) => (
          <button key={n} type="button" aria-pressed={n === day} onClick={() => setDay(n)}>
            <small>{name}</small><b>{n}</b><i className={tasks.some((t) => t.day === n && !t.done) ? 'has-work' : ''} />
          </button>
        ))}
      </div>
      <section>{shown.length ? shown.map((t) => <TaskRow key={t.id} task={t} />) : <p className="empty">Nothing planned. Add a task or take the day off.</p>}</section>
      <form className="add-task" onSubmit={submit}>
        <label htmlFor="new-task">Add your own task</label>
        <div><input id="new-task" className="field" placeholder="Revise chapter 4" autoComplete="off" value={draft} onChange={(e) => setDraft(e.target.value)} /><button className="round dark" aria-label="Add task"><Icon name="plus" /></button></div>
      </form>
    </div>
  );
}
