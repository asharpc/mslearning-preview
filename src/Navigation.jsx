import { SUBJECTS } from './data.js';
import { useStore } from './store.jsx';
import { Icon, Logo, SubjectArt } from './ui.jsx';

/** Left menu: a slim icon bar that expands into a full menu. */
export function SideMenu({ allowAll }) {
  const { showRail, menuOpen, subjects, current, subject, course, set, go } = useStore();
  if (!showRail) return null;
  const items = allowAll ? [{ ...SUBJECTS.all, id: 'all' }, ...subjects] : subjects;
  const active = allowAll ? subject : current.id;
  const pick = (id) => set({ subject: id, menuOpen: false });
  const tint = (s) => (s.id !== active ? undefined : { background: s.id === 'all' ? '#DDD8E8' : s.color });
  return (
    <>
      <nav className="rail" aria-label="Subjects">
        <button type="button" className="tap" aria-label="Expand menu" aria-expanded={menuOpen} onClick={() => set({ menuOpen: true })}><Icon name="expand" /></button>
        {items.map((s) => (
          <button key={s.id} type="button" className="rail-item" aria-label={s.name} title={s.name} aria-pressed={s.id === active} style={tint(s)} onClick={() => pick(s.id)}><SubjectArt id={s.id} size={32} /></button>
        ))}
      </nav>
      {menuOpen && (
        <div className="drawer">
          <button type="button" className="scrim" aria-label="Close menu" onClick={() => set({ menuOpen: false })} />
          <nav aria-label="Menu">
            <div className="drawer-top">
              <Logo size={40} /><b>MS Learning App</b>
              <button type="button" className="round" aria-label="Minimise menu" onClick={() => set({ menuOpen: false })}><Icon name="minimise" /></button>
            </div>
            {items.map((s) => (
              <button key={s.id} type="button" className="drawer-item" aria-pressed={s.id === active} style={tint(s)} onClick={() => pick(s.id)}>
                <SubjectArt id={s.id} size={32} /><span className="grow">{s.name}</span>{s.pct != null && <small>{s.pct}%</small>}
              </button>
            ))}
            <div className="drawer-foot">
              <button type="button" onClick={() => go('courses')}><span className="grow"><small>Course</small><b>{course.name}</b></span><Icon name="next" size={20} /></button>
              <button type="button" onClick={() => go('homeView')}><b className="grow">Change home view</b><Icon name="next" size={20} /></button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

const TABS = [['home', 'Home'], ['plan', 'Plan'], ['learn', 'Learn'], ['doubts', 'Doubts'], ['me', 'Me']];
const PARENT = { lesson: 'learn', homeView: 'me', courses: 'me', access: 'me' };

export function BottomNav() {
  const { screen, go } = useStore();
  const active = PARENT[screen] || screen;
  return (
    <nav className="bottom-nav" aria-label="Main">
      {TABS.map(([id, name]) => (
        <button key={id} type="button" aria-current={id === active ? 'page' : undefined} onClick={() => go(id)}><Icon name={id} weight={1.9} />{name}</button>
      ))}
    </nav>
  );
}
