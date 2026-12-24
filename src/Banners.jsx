import { useRef, useState } from 'react';
import { useBrand } from './brand-store.jsx';
import { useStore } from './store.jsx';

export default function Banners() {
  const { banners } = useBrand();
  const { premium, resourcesOnly, go } = useStore();
  const [at, setAt] = useState(0);
  const strip = useRef(null);
  const shown = banners.filter((b) => !(b.freeOnly && premium) && !(resourcesOnly && b.opens && b.opens !== 'access'));
  const show = (i) => strip.current.scrollTo({ left: i * strip.current.clientWidth, behavior: 'smooth' });
  return (
    <div className="banners">
      <div className="banner-strip" ref={strip} onScroll={(e) => setAt(Math.round(e.target.scrollLeft / e.target.clientWidth))}>
        {shown.map((b) => (b.opens ? (
          <button key={b.id} type="button" className="banner" onClick={() => go(b.opens)}>
            <img src={b.src} alt="" /><span><b>{b.title}</b><small>{b.text}</small></span>
          </button>
        ) : <div key={b.id} className="banner"><img src={b.src} alt={b.name} /></div>))}
      </div>
      {shown.length > 1 && (
        <div className="dots">{shown.map((b, i) => <button key={b.id} type="button" aria-label={`Banner ${i + 1} of ${shown.length}`} aria-current={i === at || undefined} onClick={() => show(i)}><i /></button>)}</div>
      )}
    </div>
  );
}
