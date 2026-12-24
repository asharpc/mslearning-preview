import { leaderboard, ordinal, rupees, subscriptionsFor } from '../data.js';
import { useStore } from '../store.jsx';
import { Header, Icon, LinkRow, StatusTag, Switch } from '../ui.jsx';

const VIEW_NAME = { today: 'Today', subjects: 'Subjects', progress: 'Progress' };

export default function Me() {
  const { course, premium, planName, paid, resources, resourcesOnly, view, showRail, done, set, go, signOut } = useStore();
  const rank = leaderboard('all', done).find((x) => x.me);
  return (
    <div className="scroll">
      <Header title="Profile and settings" back={() => go('home')} />
      <div className="body me">
      <header className="row"><span className="avatar" aria-hidden="true">A</span><span className="stack"><h2 className="title">Aisha</h2><span className="muted">{course.name}, {planName}</span></span></header>
      {!resourcesOnly && <button type="button" className="stats" aria-label="Coins and rank" onClick={() => go('ranks')}>{[['12', 'day streak'], [rank.coins, 'coins'], [ordinal(rank.rank), 'in batch']].map(([n, label]) => <span key={label}><b>{n}</b><small>{label}</small></span>)}</button>}
      <section className="settings">
        <h2>Settings</h2>
        <div>
          {!resourcesOnly && <LinkRow title="Customise home" detail={`${VIEW_NAME[view]} view. Choose and arrange sections`} onClick={() => go('homeView')} />}
          <div className="link-row"><span className="grow"><b>Subject bar on the left</b><small>{showRail ? 'Shown on Home and Learn' : 'Hidden. Use the menu button'}</small></span><Switch on={showRail} label="Subject bar on the left" onChange={() => set({ showRail: !showRail })} /></div>
          <LinkRow title="Splash screen" detail="Pictures shown when the app opens" onClick={() => go('splashSettings')} />
          <LinkRow title="Change course" detail={`Now ${course.name}`} onClick={() => go('courses')} />
        </div>
      </section>
      <section className="subscriptions">
        <h2>Subscriptions</h2>
        {!premium && !resourcesOnly && <p className="empty">No active subscription for {course.name}.</p>}
        {subscriptionsFor(paid, resources).map((s) => (
          <button key={s.id} type="button" className={`subscription is-${s.status}`} onClick={() => go('subscription', { subscriptionId: s.id })}>
            <span className="row"><b className="grow">{s.name}</b><StatusTag status={s.status} /></span>
            <span className="row"><strong>{rupees(s.amount)}</strong><small className="grow">{s.paid === s.amount ? 'Fully paid' : `Paid ${rupees(s.paid)}`}</small><Icon name="next" size={20} /></span>
            <small>{s.period}</small>
          </button>
        ))}
      </section>
      <div>
        <h2>More</h2>
        {!resourcesOnly && <LinkRow title="Coins and rank" detail="See the leaderboard for your batch" onClick={() => go('ranks')} />}
        {!resourcesOnly && <LinkRow title="My plan" detail="Tasks and live classes" onClick={() => go('plan')} />}
        <LinkRow title="Course and plan" detail={`${course.name}, ${planName}`} onClick={() => go('access')} />
        {!resourcesOnly && <LinkRow title="Ask a doubt" detail="Chat with your faculty" onClick={() => go('doubts')} />}
        <LinkRow title="Sign out" detail="You can sign in again any time" onClick={signOut} />
      </div>
      </div>
    </div>
  );
}
