import { useRef, useState } from 'react';
import { SUBJECTS } from './data.js';
import { useStore } from './store.jsx';
import { Icon, Logo, SubjectArt } from './ui.jsx';

const SIZE = 56;
const EDGE = 10;

/** Takes the place of the left bar when it is hidden. Drag it anywhere; it settles on the nearest side. */
function MenuButton() {
  const { menuSpot, menuOpen, set } = useStore();
  const start = useRef(null);
  const moved = useRef(false);
  const [drag, setDrag] = useState(null);
  const area = (e) => e.currentTarget.parentElement.getBoundingClientRect();
  const clamp = (n, max) => Math.max(EDGE, Math.min(n, max));

  const down = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY, dx: e.clientX - box.left, dy: e.clientY - box.top };
    moved.current = false;
  };
  const move = (e) => {
    const from = start.current;
    if (!from) return;
    if (!moved.current && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 6) return; // still a tap
    moved.current = true;
    const a = area(e);
    setDrag({ x: clamp(e.clientX - a.left - from.dx, a.width - SIZE - EDGE), y: clamp(e.clientY - a.top - from.dy, a.height - SIZE - EDGE) });
  };
  const up = (e) => {
    if (drag) {
      const a = area(e);
      set({ menuSpot: { side: drag.x + SIZE / 2 < a.width / 2 ? 'left' : 'right', y: drag.y / (a.height - SIZE) } });
    }
    start.current = null;
    setDrag(null);
  };
  const arrows = (e) => {
    const step = { ArrowUp: { y: Math.max(0.02, menuSpot.y - 0.08) }, ArrowDown: { y: Math.min(0.98, menuSpot.y + 0.08) }, ArrowLeft: { side: 'left' }, ArrowRight: { side: 'right' } }[e.key];
    if (step) { e.preventDefault(); set({ menuSpot: { ...menuSpot, ...step } }); }
  };
  const place = drag ? { left: drag.x, top: drag.y } : { [menuSpot.side]: EDGE, top: `calc((100% - ${SIZE}px) * ${menuSpot.y})` };
  return (
    <button type="button" className={`menu-button${drag ? ' is-dragging' : ''}`} style={place} aria-label="Open menu" aria-expanded={menuOpen} title="Tap to open, drag to move"
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={arrows}
      onClick={() => { if (!moved.current) set({ menuOpen: true }); moved.current = false; }}>
      <Icon name="menu" size={24} weight={2.2} />
    </button>
  );
}

/** Left menu on Home and Learn: a slim bar, a full menu, or hidden behind a button you can drag. */
export function SideMenu({ allowAll }) {
  const { showRail, menuOpen, subjects, current, subject, course, resourcesOnly, set, go } = useStore();
  const items = allowAll ? [{ ...SUBJECTS.all, id: 'all' }, ...subjects] : subjects;
  const active = allowAll ? subject : current.id;
  const pick = (id) => set({ subject: id, menuOpen: false });
  const tint = (s) => (s.id !== active ? undefined : { background: s.id === 'all' ? '#DDD8E8' : s.color });
  return (
    <>
      {!showRail && <MenuButton />}
      {showRail && <nav className="rail" aria-label="Subjects">
        <button type="button" className="tap" aria-label="Expand menu" aria-expanded={menuOpen} onClick={() => set({ menuOpen: true })}><Icon name="expand" /></button>
        {items.map((s) => (
          <button key={s.id} type="button" className="rail-item" aria-label={s.name} title={s.name} aria-pressed={s.id === active} style={tint(s)} onClick={() => pick(s.id)}><SubjectArt id={s.id} size={32} /></button>
        ))}
        <button type="button" className="tap rail-hide" aria-label="Hide menu" title="Hide menu" onClick={() => set({ showRail: false })}><Icon name="hide" /></button>
      </nav>}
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
                <SubjectArt id={s.id} size={32} /><span className="grow">{s.name}</span>{s.pct != null && !resourcesOnly && <small>{s.pct}%</small>}
              </button>
            ))}
            <div className="drawer-foot">
              <button type="button" onClick={() => set({ showRail: !showRail, menuOpen: false })}><b className="grow">{showRail ? 'Hide the left bar' : 'Keep on the left'}</b><Icon name={showRail ? 'hide' : 'pin'} size={20} /></button>
              <button type="button" onClick={() => go('courses')}><span className="grow"><small>Course</small><b>{course.name}</b></span><Icon name="next" size={20} /></button>
              {!resourcesOnly && <button type="button" onClick={() => go('homeView')}><b className="grow">Change home view</b><Icon name="next" size={20} /></button>}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

const TABS = [['home', 'Home'], ['plan', 'Plan'], ['learn', 'Learn'], ['live', 'Live'], ['doubts', 'Doubts']];
const PARENT = { chapter: 'learn', lesson: 'learn', notes: 'learn', pdf: 'learn', watch: 'live', subscription: 'me', ranks: 'me', homeView: 'me', courses: 'me', access: 'me' };

const RESOURCE_TABS = [['home', 'Home'], ['learn', 'Resources']];

export function BottomNav() {
  const { screen, resourcesOnly, go } = useStore();
  const active = PARENT[screen] || screen;
  const tabs = resourcesOnly ? RESOURCE_TABS : TABS;
  return (
    <nav className="bottom-nav" aria-label="Main" style={{ '--tabs': tabs.length }}>
      {tabs.map(([id, name]) => (
        <button key={id} type="button" aria-current={id === active ? 'page' : undefined} onClick={() => go(id)}><Icon name={id} weight={1.9} />{name}</button>
      ))}
    </nav>
  );
}
