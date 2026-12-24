import { useStore } from './store.jsx';
import { BottomNav } from './Navigation.jsx';
import DemoPanel from './DemoPanel.jsx';
import { Welcome, Code } from './screens/SignIn.jsx';
import Courses from './screens/Courses.jsx';
import Home from './screens/Home.jsx';
import HomeView from './screens/HomeView.jsx';
import Plan from './screens/Plan.jsx';
import Learn from './screens/Learn.jsx';
import Lesson from './screens/Lesson.jsx';
import Practice from './screens/Practice.jsx';
import Doubts from './screens/Doubts.jsx';
import Me from './screens/Me.jsx';
import Access from './screens/Access.jsx';
import PaymentPage from './screens/PaymentPage.jsx';

const SCREENS = {
  welcome: Welcome, code: Code, courses: Courses, home: Home, homeView: HomeView, plan: Plan, learn: Learn,
  lesson: Lesson, practice: Practice, doubts: Doubts, me: Me, access: Access, payment: PaymentPage,
};
const NO_NAV = ['welcome', 'code', 'practice', 'payment'];

export default function App() {
  const { screen, firstCourse } = useStore();
  const Screen = SCREENS[screen];
  const showNav = !NO_NAV.includes(screen) && !(screen === 'courses' && firstCourse);
  return (
    <main className="stage">
      <div className="phone" id="app">
        <div className="screen"><Screen key={screen} /></div>
        {showNav && <BottomNav />}
      </div>
      <DemoPanel />
    </main>
  );
}
