import { useStore } from '../store.jsx';
import { Icon, Logo } from '../ui.jsx';

/** A web page, not part of the app. In production this is a separate page opened from the office's link. */
export default function PaymentPage() {
  const { course, premium, markPaid, go } = useStore();
  return (
    <div className="scroll payment">
      <header className="row"><Logo size={44} /><span className="stack"><b>MS Learning</b><small className="muted">Payment page, opened from your link</small></span></header>
      {premium ? (
        <>
          <div className="paid" role="status"><span className="big-check"><Icon name="check" size={30} weight={2.6} /></span><h1 className="title">Payment received</h1><p>₹12,000 for {course.name}. Your app now shows Premium and every chapter is open.</p></div>
          <button type="button" className="pill bottom" onClick={() => go('home')}>Open the app</button>
        </>
      ) : (
        <>
          <div className="amount"><span>First payment</span><h1>₹12,000</h1><span>Full course fee ₹48,000</span></div>
          <dl>{[['Student', 'Aisha'], ['Course', course.name], ['Balance', '4 payments of ₹9,000']].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <button type="button" className="pill bottom" onClick={markPaid}>Pay ₹12,000</button>
          <small className="muted center">UPI, card or net banking through Razorpay</small>
        </>
      )}
    </div>
  );
}
