import { FEE, rupees } from '../data.js';
import { useStore } from '../store.jsx';
import { Icon, Logo } from '../ui.jsx';

/** A web page, not part of the app. In production this is a separate page opened from the office's link. */
export default function PaymentPage() {
  const { course, premium, payFor, resources, courseId, markPaid, go } = useStore();
  const pack = payFor === 'resources';
  const now = pack ? FEE.resources : FEE.first;
  const isPaid = pack ? Boolean(resources[courseId]) : premium;
  const facts = [['Student', 'Aisha'], ['Course', course.name], pack ? ['Includes', 'PDF resources only'] : ['Balance', `4 payments of ${rupees(FEE.later)}`]];
  return (
    <div className="scroll payment">
      <header className="row"><Logo size={44} /><span className="stack"><b>MS Learning</b><small className="muted">Payment page, opened from your link</small></span></header>
      {isPaid ? (
        <>
          <div className="paid" role="status"><span className="big-check"><Icon name="check" size={30} weight={2.6} /></span><h1 className="title">Payment received</h1><p>{rupees(now)} for {course.name}. {pack ? 'Every PDF is now open in your app.' : 'Your app now shows Premium and every chapter is open.'}</p></div>
          <button type="button" className="pill bottom" onClick={() => go('home')}>Open the app</button>
        </>
      ) : (
        <>
          <div className="amount"><span>{pack ? 'Resources only' : 'First payment'}</span><h1>{rupees(now)}</h1><span>{pack ? 'One payment, open until 31 March 2027' : `Full course fee ${rupees(FEE.total)}`}</span></div>
          <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <button type="button" className="pill bottom" onClick={markPaid}>Pay {rupees(now)}</button>
          <small className="muted center">UPI, card or net banking through Razorpay</small>
        </>
      )}
    </div>
  );
}
