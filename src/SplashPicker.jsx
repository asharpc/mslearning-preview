import { useState } from 'react';
import { useBrand, readImage } from './brand-store.jsx';

/** A button that opens the device's pictures. */
export function AddImage({ label, onAdd }) {
  const [error, setError] = useState(false);
  const pick = async (e) => {
    const [file] = e.target.files;
    e.target.value = '';
    if (!file) return;
    try { onAdd(await readImage(file, 900)); setError(false); } catch { setError(true); }
  };
  return (
    <>
      <label className="pill light upload">{label}<input type="file" accept="image/*" onChange={pick} /></label>
      {error && <p className="error" role="alert">That file is not a picture we can open. Try a JPG or PNG.</p>}
    </>
  );
}

/** Choose which pictures the splash screen shows, or add your own. */
export default function SplashPicker() {
  const { allSplash, splash, splashUploads, saved, change } = useBrand();
  const toggle = (id) => change({ splash: splash.includes(id) ? splash.filter((x) => x !== id) : [...splash, id] });
  return (
    <>
      <div className="thumbs" role="group" aria-label="Splash images">
        {allSplash.map((i) => <button key={i.id} type="button" aria-label={i.name} aria-pressed={splash.includes(i.id)} onClick={() => toggle(i.id)}><img src={i.src} alt="" /></button>)}
      </div>
      <AddImage label="Add your image" onAdd={(img) => change({ splashUploads: [...splashUploads, img], splash: [...splash, img.id] })} />
      {!saved && <p className="error" role="alert">These images are too large to remember. They will go when you reload.</p>}
    </>
  );
}
