import { useStore } from '../store.jsx';
import { Header } from '../ui.jsx';
import SplashPicker from '../SplashPicker.jsx';

export default function SplashSettings() {
  const { go } = useStore();
  return (
    <div className="scroll">
      <Header title="Splash screen" back={() => go('me')} />
      <div className="body splash-settings">
        <p className="lead">Choose the pictures you see when the app opens. Tap a picture to turn it on or off.</p>
        <SplashPicker />
        <button type="button" className="pill" onClick={() => go('splash')}>Show the splash</button>
      </div>
    </div>
  );
}
