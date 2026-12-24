import { useState } from 'react';
import { useStore } from '../store.jsx';
import { Header, Logo } from '../ui.jsx';
import Poster from '../Poster.jsx';

export function Welcome() {
  const { phone, set, go } = useStore();
  const [error, setError] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (phone.replace(/ /g, '').length === 10) go('code');
    else setError(true);
  };
  return (
    <div className="welcome">
      <Poster />
      <div className="sheet">
        <div className="brand"><Logo /><h1 className="title">MS Learning App</h1></div>
        <p className="lead">Kerala SSLC, Plus Two, NEET and JEE</p>
        <form onSubmit={submit} noValidate>
          <label htmlFor="phone">Phone number</label>
          <div className="phone-field">
            <b>+91</b>
            <input id="phone" type="tel" autoComplete="tel-national" placeholder="10-digit number" value={phone} aria-invalid={error}
              onChange={(e) => { set({ phone: e.target.value.replace(/[^0-9 ]/g, '') }); setError(false); }} />
          </div>
          {error && <p className="error" role="alert">Enter a 10-digit phone number.</p>}
          <button className="pill bottom">Send code</button>
        </form>
      </div>
    </div>
  );
}

export function Code() {
  const { phone, go } = useStore();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (code.length === 4) go('courses', { firstCourse: true, signedIn: true });
    else setError(true);
  };
  return (
    <div className="scroll">
      <Header title="MS Learning App" back={() => go('welcome')} />
      <form className="code-form" onSubmit={submit} noValidate>
        <h1 className="title big">Enter the code</h1>
        <p className="lead">We sent a 4-digit code to +91 {phone}.</p>
        <label htmlFor="otp">Code</label>
        <input id="otp" className="code-field" inputMode="numeric" autoComplete="one-time-code" placeholder="0000" value={code} aria-invalid={error}
          onChange={(e) => { setCode(e.target.value.replace(/\D/g, '').slice(0, 4)); setError(false); }} />
        {error && <p className="error" role="alert">Enter all 4 digits.</p>}
        <button className="pill bottom">Sign in</button>
      </form>
    </div>
  );
}
