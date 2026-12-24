import { useStore } from '../store.jsx';
import { Header, Icon } from '../ui.jsx';

const FREE = ['First chapter of each subject', 'Daily plan and doubts'];
const PAID = ['All chapters, videos and notes', 'Live classes', 'Mock exams and all practice'];

/** Shows what is open. Never shows a price or a pay button: payment happens outside the app. */
export default function Access() {
  const { course, premium, requested, set, go } = useStore();
  return (
    <div className="scroll">
      <Header title="Course and plan" back={() => go('home')} />
      <div className="body">
        <div className={`plan-card${premium ? ' is-premium' : ''}`}>
          <span>{course.name}</span><strong>{premium ? 'Premium' : 'Free'}</strong>
          <span>{premium ? 'Everything is open until 31 March 2027' : 'Contact our office to open the full course. It opens here as soon as they confirm.'}</span>
        </div>
        <div>
          <h2 className="list-title">What is open</h2>
          {[...FREE, ...PAID].map((name) => {
            const open = premium || FREE.includes(name);
            return <div key={name} className={`perk${open ? '' : ' is-off'}`}><Icon name={open ? 'check' : 'lock'} size={20} /><span className="grow">{name}</span><small>{open ? 'Open' : 'Locked'}</small></div>;
          })}
        </div>
        {!premium && (requested
          ? <p className="notice" role="status"><b>Request sent.</b> Our office will contact you on your phone number.</p>
          : <button type="button" className="pill" onClick={() => set({ requested: true })}>Ask the office to call me</button>)}
      </div>
    </div>
  );
}
