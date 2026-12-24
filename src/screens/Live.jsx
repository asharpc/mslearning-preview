import { useState } from 'react';
import { useStore } from '../store.jsx';
import { Icon, ProfileButton, SubjectTile } from '../ui.jsx';

function LiveRow({ item }) {
  const { premium, go, hasReminder, toggleReminder } = useStore();
  const locked = item.pro && !premium;
  const on = hasReminder(item.id);
  const watch = () => go('watch', { liveId: item.id });
  return (
    <div className={`task live-row${item.status === 'live' ? ' is-live' : ''}`}>
      <SubjectTile id={item.s} />
      <span className="grow"><b>{item.title}</b><small>{item.status === 'live' && <strong>Live now. </strong>}{item.when}{!item.pro && !premium && ', free'}</small></span>
      {locked ? <button type="button" className="tap" aria-label={`Locked: ${item.title}`} onClick={() => go('access')}><Icon name="lock" size={20} /></button>
        : item.status === 'upcoming' ? <button type="button" className={`small-pill${on ? ' is-on' : ''}`} aria-pressed={on} aria-label={`Remind me: ${item.title}`} onClick={() => toggleReminder(item.id)}><Icon name={on ? 'check' : 'bell'} size={16} weight={2.2} />{on ? 'Set' : 'Remind'}</button>
          : <button type="button" className="small-pill is-on" aria-label={`${item.status === 'live' ? 'Join' : 'Watch'}: ${item.title}`} onClick={watch}>{item.status === 'live' ? 'Join' : 'Watch'}</button>}
    </div>
  );
}

/** short: the home version, with two classes from each list. */
export function LiveList({ short }) {
  const { lives, inSubject, go } = useStore();
  const [tab, setTab] = useState('upcoming');
  const mine = short ? lives.filter(inSubject) : lives;
  const list = mine.filter((l) => l.status === tab);
  return (
    <div className="live-list">
      {short && <div className="section-head"><h2>Live classes</h2><button type="button" className="text-link" onClick={() => go('live')}>See all</button></div>}
      {mine.filter((l) => l.status === 'live').map((l) => <LiveRow key={l.id} item={l} />)}
      <div className="tabs" role="group" aria-label="Live classes">
        {[['upcoming', 'Upcoming'], ['past', 'Past']].map(([id, name]) => <button key={id} type="button" aria-pressed={id === tab} onClick={() => setTab(id)}>{name}</button>)}
      </div>
      {list.length ? list.slice(0, short ? 2 : undefined).map((l) => <LiveRow key={l.id} item={l} />) : <p className="empty">No {tab} classes for this subject.</p>}
    </div>
  );
}

export default function Live() {
  return <div className="scroll plan"><header className="page-top"><h1 className="title">Live classes</h1><ProfileButton /></header><LiveList /></div>;
}
