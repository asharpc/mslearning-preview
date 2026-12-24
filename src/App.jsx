import { useStore } from './store.jsx';
import { BottomNav } from './Navigation.jsx';
import DemoPanel from './DemoPanel.jsx';
import Splash from './screens/Splash.jsx';
import { Welcome, Code } from './screens/SignIn.jsx';
import Courses from './screens/Courses.jsx';
import Home from './screens/Home.jsx';
import HomeView from './screens/HomeView.jsx';
import Plan from './screens/Plan.jsx';
import Learn from './screens/Learn.jsx';
import Chapter from './screens/Chapter.jsx';
import Notes from './screens/Notes.jsx';
import SplashSettings from './screens/SplashSettings.jsx';
import Ranks from './screens/Ranks.jsx';
import Pdf from './screens/Pdf.jsx';
import Live from './screens/Live.jsx';
import Watch from './screens/Watch.jsx';
import Subscription from './screens/Subscription.jsx';
import Lesson from './screens/Lesson.jsx';
import Practice from './screens/Practice.jsx';
import Doubts from './screens/Doubts.jsx';
import Me from './screens/Me.jsx';
import Access from './screens/Access.jsx';
import PaymentPage from './screens/PaymentPage.jsx';

const Mentor = () => <Doubts mentor />;

const SCREENS = {
  splash: Splash, chapter: Chapter, notes: Notes, live: Live, pdf: Pdf, ranks: Ranks, mentor: Mentor, splashSettings: SplashSettings, watch: Watch, subscription: Subscription,
  welcome: Welcome, code: Code, courses: Courses, home: Home, homeView: HomeView, plan: Plan, learn: Learn,
  lesson: Lesson, practice: Practice, doubts: Doubts, me: Me, access: Access, payment: PaymentPage,
};
const NO_NAV = ['mentor', 'splash', 'welcome', 'code', 'practice', 'payment'];

export default function App() {
  const { screen, firstCourse, subject, path, backTo } = useStore();
  const Screen = SCREENS[screen];
  const showNav = !NO_NAV.includes(screen) && !(screen === 'courses' && firstCourse) && backTo !== 'mentor';
  return (
    <main className="stage">
      <div className="phone" id="app">
        <div className="screen"><Screen key={['lesson', 'notes', 'practice'].includes(screen) ? [screen, subject, ...path].join() : screen} /></div>
        {showNav && <BottomNav />}
      </div>
      <DemoPanel />
    </main>
  );
}
