import { useBrand } from './brand-store.jsx';
import SplashPicker, { AddImage } from './SplashPicker.jsx';
import { useStore } from './store.jsx';

/** Demo only: stands in for the office (payments) and the admin panel (splash and banners). Remove for the real app. */
export default function DemoPanel() {
  const { go, courseId, paid, resources } = useStore();
  const brand = useBrand();
  const show = (screen, more) => {
    go(screen, { firstCourse: false, signedIn: true, ...more });
    document.getElementById('app').scrollIntoView({ block: 'start' });
  };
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
        <h3>Doubts</h3>
        <p>See the chat as the mentor does. Tap an attached video or PDF to open it.</p>
        <button type="button" className="pill" onClick={() => show('mentor')}>Open mentor view</button>
      </section>
      <section>
        <h3>Splash screen</h3>
        <SplashPicker />
        <label htmlFor="splash-text">Message</label>
        <input id="splash-text" className="field" maxLength={60} value={brand.message} onChange={(e) => brand.change({ message: e.target.value })} />
        <button type="button" className="pill" onClick={() => { go('splash'); document.getElementById('app').scrollIntoView({ block: 'start' }); }}>Show the splash</button>
      </section>
      <section>
        <h3>Home banners</h3>
        <AddImage label="Add your banner" onAdd={(img) => { brand.change({ bannerUploads: [img, ...brand.bannerUploads] }); show('home'); }} />
        <button type="button" className="text-link" onClick={brand.reset}>Reset splash and banners</button>
      </section>
      <p className="small">Design preview with sample data. Any 10-digit number and any 4-digit code will sign you in.</p>
    </aside>
  );
}
