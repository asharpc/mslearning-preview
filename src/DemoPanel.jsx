import { useStore } from './store.jsx';

/** Demo only: stands in for the office sending a payment link. Remove for the real app. */
export default function DemoPanel() {
  const { go } = useStore();
  const show = (screen, more) => {
    go(screen, { firstCourse: false, signedIn: true, ...more });
    document.getElementById('app').scrollIntoView({ block: 'start' });
  };
  return (
    <aside className="demo">
      <h2>Try the payment flow</h2>
      <p>The app never takes payment. The office sends the student a link, and the app turns Premium once it is paid.</p>
      <button type="button" className="pill" onClick={() => show('payment')}>Open the payment link</button>
      <button type="button" className="pill light" onClick={() => show('home', { paid: {}, requested: false })}>Set back to Free</button>
      <p className="small">Design preview with sample data. Any 10-digit number and any 4-digit code will sign you in.</p>
    </aside>
  );
}
