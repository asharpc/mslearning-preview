import { MINI, SECTIONS, buildSections } from '../data.js';
import { useStore } from '../store.jsx';
import { Header, Icon, Switch } from '../ui.jsx';

const VIEWS = [['today', 'Today'], ['subjects', 'Subjects'], ['progress', 'Progress']];
const COLORS = ['#C9B8F5', '#FFD0A1', '#D9EC7C', '#FFB3DC'];

export default function HomeView() {
  const { view, sections, showRail, set, go } = useStore();
  const toggle = (id) => set({ sections: sections.map((s) => (s.id === id ? { ...s, on: !s.on } : s)) });
  const move = (from, to) => {
    if (to < 0 || to >= sections.length) return;
    const list = [...sections];
    [list[from], list[to]] = [list[to], list[from]];
    set({ sections: list });
  };
  return (
    <div className="scroll">
      <Header title="Customise home" back={() => go('me')} />
      <div className="body">
        <p className="lead">Pick what you want to see first. You can change it any time.</p>
        <div className="view-cards" role="group" aria-label="Home view">
          {VIEWS.map(([id, name]) => (
            <button key={id} type="button" aria-pressed={id === view} onClick={() => set({ view: id, sections: buildSections(id) })}>
              <svg aria-hidden="true" viewBox="0 0 90 104">
                {MINI[id].map((d, i) => d && <path key={i} d={d} fill={COLORS[i]} />)}
                <path d="M10 10h38v7H10z" fill="#17151F" />
              </svg>
              {name}
            </button>
          ))}
        </div>
        <div>
          <div className="section-head"><h2>Show on home</h2><button type="button" className="text-link" onClick={() => set({ sections: buildSections(view), showRail: true })}>Reset</button></div>
          {sections.map(({ id, on }, i) => (
            <div key={id} className={`option${on ? '' : ' is-off'}`}>
              <span className="grow">{SECTIONS[id]}</span>
              <button type="button" className="tap" aria-label={`Move ${SECTIONS[id]} up`} disabled={i === 0} onClick={() => move(i, i - 1)}><Icon name="up" size={20} /></button>
              <button type="button" className="tap" aria-label={`Move ${SECTIONS[id]} down`} disabled={i === sections.length - 1} onClick={() => move(i, i + 1)}><Icon name="down" size={20} /></button>
              <Switch on={on} label={SECTIONS[id]} onChange={() => toggle(id)} />
            </div>
          ))}
          <div className="option"><span className="grow">Subject bar on the left</span><Switch on={showRail} label="Subject bar on the left" onChange={() => set({ showRail: !showRail })} /></div>
        </div>
        <button type="button" className="pill" onClick={() => go('home')}>See my home</button>
      </div>
    </div>
  );
}
