import { COURSES, SUBJECTS } from '../data.js';
import { useStore } from '../store.jsx';
import { Header, Logo } from '../ui.jsx';

export default function Courses() {
  const { courseId, firstCourse, chooseCourse, go } = useStore();
  return (
    <div className="scroll">
      {!firstCourse && <Header title="Choose a course" back={() => go('home')} />}
      <div className="body tight">
        {firstCourse && <div className="first-course"><Logo /><h1 className="title">What are you preparing for?</h1></div>}
        {Object.entries(COURSES).map(([id, c]) => {
          const now = id === courseId && !firstCourse;
          return (
            <button key={id} type="button" className="course-card" aria-pressed={now} style={{ background: c.color }} onClick={() => chooseCourse(id)}>
              <span className="course-top"><span className="grow"><b>{c.name}</b><span>{c.about}</span></span>{now && <strong>Now</strong>}</span>
              <small>{c.keys.map((k) => SUBJECTS[k].name).join(', ')}</small>
            </button>
          );
        })}
      </div>
    </div>
  );
}
