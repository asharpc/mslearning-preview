import { useStore } from '../store.jsx';
import { Icon, LinkRow } from '../ui.jsx';

const VIEW_NAME = { today: 'Today', subjects: 'Subjects', progress: 'Progress' };

export default function Me() {
  const { course, premium, view, go, signOut } = useStore();
  return (
    <div className="scroll me">
      <header className="row"><span className="avatar" aria-hidden="true">A</span><span className="stack"><h1 className="title">Aisha</h1><span className="muted">{course.name}, {premium ? 'Premium' : 'Free'}</span></span></header>
      <div className="stats">{[['12', 'day streak'], ['340', 'coins'], ['8th', 'in batch']].map(([n, label]) => <span key={label}><b>{n}</b><small>{label}</small></span>)}</div>
      <button type="button" className="home-view-card" onClick={() => go('homeView')}><span className="grow"><b>Home view</b><span>Now showing {VIEW_NAME[view]}. Choose what your home shows first.</span></span><Icon name="next" size={20} /></button>
      <div>
        <LinkRow title="My plan" detail="Tasks and live classes" onClick={() => go('plan')} />
        <LinkRow title="Course and plan" detail={`${course.name}, ${premium ? 'premium' : 'free plan'}`} onClick={() => go('access')} />
        <LinkRow title="Change course" detail="SSLC, Plus Two, NEET or JEE" onClick={() => go('courses')} />
        <LinkRow title="Ask a doubt" detail="Chat with your faculty" onClick={() => go('doubts')} />
        <LinkRow title="Sign out" detail="You can sign in again any time" onClick={signOut} />
      </div>
    </div>
  );
}
