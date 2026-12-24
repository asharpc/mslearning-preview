import { rupees, subscriptionsFor } from '../data.js';
import { useStore } from '../store.jsx';
import { Header, StatusTag } from '../ui.jsx';

export default function Subscription() {
  const { paid, resources, subscriptionId, go } = useStore();
  const all = subscriptionsFor(paid, resources);
  const s = all.find((x) => x.id === subscriptionId) || all[0];
  const balance = s.amount - s.paid;
  return (
    <div className="scroll">
      <Header title="Subscription" back={() => go('me')} />
      <div className="body">
        <div className={`plan-card${s.status === 'active' ? ' is-premium' : ''}`}>
          <span className="row"><span className="grow">{s.name}</span><StatusTag status={s.status} /></span>
          <strong>{rupees(s.amount)}</strong><span>{s.period}</span>
        </div>
        <dl className="facts">
          <div><dt>Paid</dt><dd>{rupees(s.paid)}</dd></div>
          <div><dt>Balance</dt><dd>{rupees(balance)}</dd></div>
        </dl>
        <div>
          <h2 className="list-title">Payments</h2>
          {s.payments.map((p) => <div key={p.date} className="payment-row"><span className="grow"><b>{rupees(p.amount)}</b><small>{p.date}</small></span><StatusTag status={p.paid ? 'paid' : 'due'} /></div>)}
        </div>
        {s.status === 'active' && balance > 0 && <p className="empty">Our office sends you a link before each payment.</p>}
        {s.status === 'expired' && s.id !== 'foundation' && <button type="button" className="pill" onClick={() => go('access')}>Renew this course</button>}
      </div>
    </div>
  );
}
