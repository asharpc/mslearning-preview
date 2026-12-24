import { createContext, useContext, useEffect, useState } from 'react';
import { COURSES, SUBJECTS, TODAY, buildSections, tasksFor } from './data.js';

const KEY = 'ms-learning-app';
const SAVED = ['signedIn', 'phone', 'courseId', 'paid', 'view', 'sections', 'showRail', 'tasksByCourse'];
const START = {
  screen: 'welcome', signedIn: false, phone: '', courseId: 'plus2', firstCourse: false,
  paid: {}, requested: false,
  view: 'today', sections: buildSections('today'), showRail: true, menuOpen: false,
  subject: 'all', tasksByCourse: {}, tab: 'Videos', lesson: null, sent: [],
};

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {};
    return { ...START, ...saved, screen: saved.signedIn ? 'home' : 'welcome' };
  } catch {
    return START;
  }
}

const Store = createContext(null);
export const useStore = () => useContext(Store);

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);
  const set = (change) => setState((s) => ({ ...s, ...(typeof change === 'function' ? change(s) : change) }));

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(SAVED.map((k) => [k, state[k]]))));
    } catch { /* private mode: the app still works, it just forgets */ }
  }, [state]);

  const { courseId, subject } = state;
  const course = COURSES[courseId];
  const premium = Boolean(state.paid[courseId]);
  const subjects = course.keys.map((id) => ({
    ...SUBJECTS[id], id, chapters: course.ch[id],
    // Free students have only the first of four chapters.
    pct: premium ? SUBJECTS[id].pct : Math.round(SUBJECTS[id].pct / 4),
  }));
  const current = subjects.find((s) => s.id === subject) || subjects[0];
  const tasks = state.tasksByCourse[courseId] || tasksFor(courseId);
  const isLocked = (task) => task.pro && !premium;
  const todo = tasks.filter((t) => t.day === TODAY && !t.done && !isLocked(t));

  const setTasks = (change) => set((s) => ({
    tasksByCourse: { ...s.tasksByCourse, [courseId]: change(s.tasksByCourse[courseId] || tasksFor(courseId)) },
  }));

  const value = {
    ...state, set, course, premium, subjects, current, tasks, isLocked, todo,
    inSubject: (t) => subject === 'all' || t.s === subject,
    go: (screen, more) => set({ screen, menuOpen: false, ...more }),
    toggleTask: (id) => setTasks((all) => all.map((t) => (t.id === id ? { ...t, done: !t.done } : t))),
    addTask: (title, day) => setTasks((all) => [...all, { id: Date.now(), day, time: 'Any time', title, s: current.id, kind: 'my task', done: false, pro: false }]),
    chooseCourse: (id) => set({ courseId: id, screen: 'home', subject: 'all', lesson: null, sent: [], requested: false, firstCourse: false }),
    openLesson: (id, chapter) => set({ screen: 'lesson', subject: id, lesson: chapter, menuOpen: false }),
    markPaid: () => set((s) => ({ paid: { ...s.paid, [s.courseId]: true }, requested: false })),
    signOut: () => set({ screen: 'welcome', signedIn: false, phone: '', menuOpen: false }),
  };
  return <Store.Provider value={value}>{children}</Store.Provider>;
}
