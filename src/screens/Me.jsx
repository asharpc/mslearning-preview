import { leaderboard, ordinal, rupees, subscriptionsFor } from '../data.js';
import { useStore } from '../store.jsx';
import { Header, Icon, LinkRow, StatusTag } from '../ui.jsx';

const VIEW_NAME = { today: 'Today', subjects: 'Subjects', progress: 'Progress' };

export default function Me() {
  const { course, premium, planName, paid, resources, resourcesOnly, view, done, go, signOut } = useStore();
  const rank = leaderboard('all', done).find((x) => x.me);
  return (
    <div className="scroll">
      <Header title="Profile and settings" back={() => go('home')} />
      <div className="body me">
      <header className="row"><span className="avatar" aria-hidden="true">A</span><span className="stack"><h2 className="title">Aisha</h2><span className="muted">{course.name}, {planName}</span></span></header>
      {!resourcesOnly && <button type="button" className="stats" aria-label="Coins and rank" onClick={() => go('ranks')}>{[['12', 'day streak'], [rank.coins, 'coins'], [ordinal(rank.rank), 'in batch']].map(([n, label]) => <span key={label}><b>{n}</b><small>{label}</small></span>)}</button>}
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
      {!resourcesOnly && <button type="button" className="home-view-card" onClick={() => go('homeView')}><span className="grow"><b>Home view</b><span>Now showing {VIEW_NAME[view]}. Choose what your home shows first.</span></span><Icon name="next" size={20} /></button>}
      <div>
        {!resourcesOnly && <LinkRow title="Coins and rank" detail="See the leaderboard for your batch" onClick={() => go('ranks')} />}
        {!resourcesOnly && <LinkRow title="My plan" detail="Tasks and live classes" onClick={() => go('plan')} />}
        <LinkRow title="Course and plan" detail={`${course.name}, ${planName}`} onClick={() => go('access')} />
        <LinkRow title="Change course" detail="SSLC, Plus Two, NEET or JEE" onClick={() => go('courses')} />
        {!resourcesOnly && <LinkRow title="Ask a doubt" detail="Chat with your faculty" onClick={() => go('doubts')} />}
        <LinkRow title="Sign out" detail="You can sign in again any time" onClick={signOut} />
      </div>
      </div>
    </div>
  );
}
