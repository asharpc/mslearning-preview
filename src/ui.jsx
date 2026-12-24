import { SUBJECTS, ICON } from './data.js';
import { useStore } from './store.jsx';

const PATHS = {
  ...ICON,
  back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', down: 'M6 10l6 6 6-6', up: 'M6 14l6-6 6 6',
  check: 'M5 12.5l4.5 4.5L19 7.5', lock: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z', plus: 'M12 5v14M5 12h14',
  pause: 'M9 6v12M15 6v12', send: 'M12 19V5M6 11l6-6 6 6',
  adjust: 'M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4',
  expand: 'M4 5h16v14H4zM10 5v14M13.5 9.5L16 12l-2.5 2.5', minimise: 'M4 5h16v14H4zM10 5v14M16 9.5L13.5 12l2.5 2.5',
  notes: 'M6 3h9l4 4v14H6zM9 11h7M9 15h7', list: 'M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2',
  camera: 'M4 7h4l2-3h4l2 3h4v12H4zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4',
};

export function Icon({ name, size = 22, weight = 1.8 }) {
  if (name === 'play') {
    return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l12 7-12 7z" /></svg>;
  }
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function SubjectArt({ id, size = 30 }) {
  const { fill, line } = SUBJECTS[id];
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" strokeLinecap="round" strokeLinejoin="round">
      <path d={fill} fill="#fff" />
      <path d={line} fill="none" stroke="#17151F" strokeWidth="2.2" />
    </svg>
  );
}

export const SubjectTile = ({ id, color }) => (
  <span className="tile" style={{ background: color || SUBJECTS[id].color }}><SubjectArt id={id} /></span>
);

export const Logo = ({ size = 52 }) => (
  <span aria-hidden="true" className="logo" style={{ width: size, height: size, fontSize: size * 0.4, borderRadius: size * 0.32 }}>MS</span>
);

export const Bar = ({ value, className = '' }) => (
  <span className={`bar ${className}`}><span style={{ width: `${value}%` }} /></span>
);

export const Header = ({ title, back }) => (
  <header className="header">
    <button type="button" className="round" aria-label="Back" onClick={back}><Icon name="back" /></button>
    <h1>{title}</h1>
  </header>
);

export const Switch = ({ on, label, onChange }) => (
  <button type="button" role="switch" className="switch" aria-checked={on} aria-label={label} onClick={onChange}><span><i /></span></button>
);

/** A row that opens something. Shows a lock when the student is on the free plan. */
export const LinkRow = ({ title, detail, locked, onClick }) => (
  <button type="button" className={`link-row${locked ? ' is-locked' : ''}`} onClick={onClick}>
    <span className="grow"><b>{title}</b><small>{detail}</small></span>
    <Icon name={locked ? 'lock' : 'next'} size={20} />
  </button>
);

export function TaskRow({ task }) {
  const { todo, isLocked, toggleTask, go } = useStore();
  const locked = isLocked(task);
  const next = todo[0]?.id === task.id;
  const color = SUBJECTS[task.s].color;
  const detail = locked ? `${task.time}, premium` : next ? `Next, ${task.time}` : `${task.time}, ${task.kind}`;
  return (
    <div className={`task${next ? ' is-next' : ''}${task.done ? ' is-done' : ''}`} style={next ? { background: color } : undefined}>
      <SubjectTile id={task.s} color={next ? '#fff' : color} />
      <span className="grow"><b>{task.title}</b><small>{detail}</small></span>
      {locked ? (
        <button type="button" className="tap" aria-label={`Locked: ${task.title}`} onClick={() => go('access')}><Icon name="lock" size={20} /></button>
      ) : (
        <button type="button" className="tap" aria-label={`${task.done ? 'Mark not done' : 'Mark done'}: ${task.title}`} onClick={() => toggleTask(task.id)}>
          <span className="tick">{task.done && <Icon name="check" size={16} weight={3} />}</span>
        </button>
      )}
    </div>
  );
}
