import { useEffect, useState } from 'react';
import { APP_NAME, SPLASH_SECONDS } from '../branding.js';
import { useBrand } from '../brand-store.jsx';
import { useStore } from '../store.jsx';
import { Logo } from '../ui.jsx';

export default function Splash() {
  const { splashImages, message } = useBrand();
  const { signedIn, go } = useStore();
  const [at, setAt] = useState(0);
  const finish = () => go(signedIn ? 'home' : 'welcome');
  useEffect(() => {
    const timer = setTimeout(() => (at + 1 < splashImages.length ? setAt(at + 1) : finish()), SPLASH_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [at, splashImages.length, signedIn]);
  return (
    <button type="button" className="splash" aria-label={`${APP_NAME}. Skip`} onClick={finish}>
      {splashImages.map((i, n) => <img key={i.id} src={i.src} alt="" className={n === at ? 'is-on' : ''} />)}
      <span className="splash-card">
        <Logo size={60} /><b className="title">{APP_NAME}</b><span className="lead">{message}</span>
        {splashImages.length > 1 && <span className="splash-dots">{splashImages.map((i, n) => <i key={i.id} className={n === at ? 'is-on' : ''} />)}</span>}
      </span>
    </button>
  );
}
