import { SUBJECTS, ICON } from './data.js';
import { useStore } from './store.jsx';

const PATHS = {
  ...ICON,
  back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', down: 'M6 10l6 6 6-6', up: 'M6 14l6-6 6 6',
  check: 'M5 12.5l4.5 4.5L19 7.5', lock: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z', plus: 'M12 5v14M5 12h14',
  pause: 'M9 6v12M15 6v12', send: 'M12 19V5M6 11l6-6 6 6',
  adjust: 'M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4',
  expand: 'M4 5h16v14H4zM10 5v14M13.5 9.5L16 12l-2.5 2.5', minimise: 'M4 5h16v14H4zM10 5v14M16 9.5L13.5 12l2.5 2.5',
  hide: 'M12 6l-6 6 6 6M19 6l-6 6 6 6', menu: 'M5 7h14M5 12h14M5 17h9', pin: 'M4 5h16v14H4zM10 5v14',
  notes: 'M6 3h9l4 4v14H6zM9 11h7M9 15h7', list: 'M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2',
  live: 'M3 7h12v10H3zM15 11l6-3v8l-6-3M8 10v4l3-2z',
  close: 'M6 6l12 12M18 6L6 18',
  replay: 'M5 12a7 7 0 1 0 2.5-5.4M5 4v4h4', full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6', download: 'M12 4v11M7 11l5 5 5-5M5 20h14', bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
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

export const Header = ({ title, back, children }) => (
  <header className="header">
    <button type="button" className="round" aria-label="Back" onClick={back}><Icon name="back" /></button>
    <h1 className="grow">{title}</h1>
    {children}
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

export const StatusTag = ({ status }) => <span className={`status ${status}`}>{{ active: 'Active', expired: 'Expired', paid: 'Paid', due: 'Due' }[status]}</span>;

/** Top right on every main page. Opens the profile, with its settings. */
export function ProfileButton() {
  const { go } = useStore();
  return <button type="button" className="round" aria-label="Profile and settings" onClick={() => go('me')}><Icon name="me" /></button>;
}

export const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** Sits over a video, class or PDF. Opens the doubts chat with that item pinned. */
export const AskButton = ({ onClick }) => <button type="button" className="ask-button" aria-label="Ask a doubt about this" onClick={onClick}><Icon name="doubts" size={18} weight={2.2} />Ask</button>;
