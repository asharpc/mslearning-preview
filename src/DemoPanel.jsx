import { useState } from 'react';
import { useBrand, readImage } from './brand-store.jsx';
import { useStore } from './store.jsx';

/** Demo only: stands in for the office (payments) and the admin panel (splash and banners). Remove for the real app. */
export default function DemoPanel() {
  const { go, courseId, paid, resources } = useStore();
  const brand = useBrand();
  const [error, setError] = useState('');
  const show = (screen, more) => {
    go(screen, { firstCourse: false, signedIn: true, ...more });
    document.getElementById('app').scrollIntoView({ block: 'start' });
  };
  const add = async (e, save) => {
    const [file] = e.target.files;
    e.target.value = '';
    if (!file) return;
    try { save(await readImage(file, 900)); setError(''); } catch { setError('That file is not a picture we can open. Try a JPG or PNG.'); }
  };
  const toggleSplash = (id) => brand.change({ splash: brand.splash.includes(id) ? brand.splash.filter((x) => x !== id) : [...brand.splash, id] });
  return (
    <aside className="demo">
      <h2>Try it as the office</h2>
      <section>
        <h3>Payment and subscription</h3>
        <p>The app never takes payment. The office sends a link, and the app opens what was paid for.</p>
        <button type="button" className="pill" onClick={() => show('payment', { payFor: 'full' })}>Full course link</button>
        <button type="button" className="pill" onClick={() => show('payment', { payFor: 'resources' })}>Resources only link</button>
        <div className="pair">
          <button type="button" className="pill light" onClick={() => show('me', { paid: { ...paid, [courseId]: 'expired' }, resources: { ...resources, [courseId]: false }, requested: '' })}>Set to Expired</button>
          <button type="button" className="pill light" onClick={() => show('home', { paid: {}, resources: {}, requested: '' })}>Set back to Free</button>
        </div>
      </section>
      <section>
        <h3>Splash screen</h3>
        <div className="thumbs" role="group" aria-label="Splash images">
          {brand.allSplash.map((i) => <button key={i.id} type="button" aria-label={i.name} aria-pressed={brand.splash.includes(i.id)} onClick={() => toggleSplash(i.id)}><img src={i.src} alt="" /></button>)}
        </div>
        <label className="pill light upload">Add your image<input type="file" accept="image/*" onChange={(e) => add(e, (img) => brand.change({ splashUploads: [...brand.splashUploads, img], splash: [...brand.splash, img.id] }))} /></label>
        <label htmlFor="splash-text">Message</label>
        <input id="splash-text" className="field" maxLength={60} value={brand.message} onChange={(e) => brand.change({ message: e.target.value })} />
        <button type="button" className="pill" onClick={() => { go('splash'); document.getElementById('app').scrollIntoView({ block: 'start' }); }}>Show the splash</button>
      </section>
      <section>
        <h3>Home banners</h3>
        <label className="pill light upload">Add your banner<input type="file" accept="image/*" onChange={(e) => add(e, (img) => { brand.change({ bannerUploads: [img, ...brand.bannerUploads] }); show('home'); })} /></label>
        <button type="button" className="text-link" onClick={() => { brand.reset(); setError(''); }}>Reset splash and banners</button>
      </section>
      {error && <p className="error" role="alert">{error}</p>}
      {!brand.saved && <p className="error" role="alert">These images are too large to remember. They will go when you reload.</p>}
      <p className="small">Design preview with sample data. Any 10-digit number and any 4-digit code will sign you in.</p>
    </aside>
  );
}
