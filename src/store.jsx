import { createContext, useContext, useEffect, useState } from 'react';
import { COURSES, SECTIONS, SUBJECTS, TODAY, buildSections, livesFor, tasksFor } from './data.js';
import { topicsFor } from './syllabus.js';

const KEY = 'ms-learning-app';
const SAVED = ['signedIn', 'phone', 'courseId', 'paid', 'view', 'sections', 'showRail', 'tasksByCourse', 'menuSpot', 'resources', 'last', 'positions', 'done', 'reminders'];
const START = {
  screen: 'splash', signedIn: false, phone: '', courseId: 'plus2', firstCourse: false,
  paid: {}, resources: {}, requested: '', payFor: 'full', learnTab: 'lessons', pdf: null,
  view: 'today', sections: buildSections('today'), showRail: true, menuOpen: false, menuSpot: { side: 'left', y: 0.78 },
  subject: 'all', tasksByCourse: {}, sent: [],
  // Doubts chat. about: the video, PDF or class pinned to the next message. backTo and openAt: set when content is opened from the chat.
  chatSubject: 'phys', about: null, backTo: null, openAt: null,
  // Where the student is: chapter, topic and subtopic numbers inside the current subject.
  path: [0, 0, 0], last: {}, positions: {}, done: {},
  reminders: {}, liveId: null, subscriptionId: null,
};

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {};
    const state = { ...START, ...saved, screen: 'splash' };
    // Choices saved by an older version: 'paid' was true or false, and some home sections did not exist.
    state.paid = Object.fromEntries(Object.entries(state.paid).map(([id, v]) => [id, v === true ? 'active' : v]));
    const missing = Object.keys(SECTIONS).filter((id) => !state.sections.some((s) => s.id === id));
    state.sections = [...state.sections, ...missing.map((id) => ({ id, on: true }))];
    return state;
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
  const premium = state.paid[courseId] === 'active';
  const hasResources = Boolean(state.resources[courseId]);
  const resourcesOnly = hasResources && !premium; // sees PDFs and nothing else
  const subjects = course.keys.map((id) => ({
    ...SUBJECTS[id], id, chapters: course.ch[id],
    // Free students have only the first of four chapters.
    pct: premium ? SUBJECTS[id].pct : Math.round(SUBJECTS[id].pct / 4),
  }));
  const current = subjects.find((s) => s.id === subject) || subjects[0];
  const tasks = state.tasksByCourse[courseId] || tasksFor(courseId);
  const isLocked = (task) => task.pro && !premium;
  const todo = tasks.filter((t) => t.day === TODAY && !t.done && !isLocked(t));

  const keyOf = (path) => [courseId, current.id, ...path].join('.');
  const place = (path, subjectId = current.id) => {
    const chapter = course.ch[subjectId][path[0]];
    const topic = topicsFor(subjectId, chapter)[path[1]];
    return { chapter, topic: topic.name, name: topic.subtopics[path[2]] };
  };

  const setTasks = (change) => set((s) => ({
    tasksByCourse: { ...s.tasksByCourse, [courseId]: change(s.tasksByCourse[courseId] || tasksFor(courseId)) },
  }));

  const value = {
    ...state, set, course, premium, resourcesOnly, pdfsOpen: premium || hasResources, subjects, current, tasks, isLocked, todo,
    keyOf, place, lives: livesFor(courseId),
    planName: premium ? 'Premium' : hasResources ? 'Resources' : state.paid[courseId] === 'expired' ? 'Expired' : 'Free',
    lastPath: (id) => state.last[`${courseId}.${id}`] || [0, 0, 0],
    inSubject: (t) => subject === 'all' || t.s === subject,
    go: (screen, more) => set({ screen, menuOpen: false, backTo: null, openAt: null, ...more }),
    /** Back to the chat when the content was opened from there, otherwise to its own page. */
    goBack: (screen, more) => set((s) => ({ ...more, screen: s.backTo || screen, backTo: null, openAt: null })),
    /** about: { type: 'video' | 'notes' | 'pdf' | 'live' | 'recording', subject, title, detail, time?, path?, pdf?, liveId? } */
    askAbout: (about) => set({ screen: 'doubts', about, chatSubject: about.subject, backTo: null, openAt: null }),
    openContent: (about, from) => set({
      screen: { video: 'lesson', notes: 'notes', pdf: 'pdf' }[about.type] || 'watch', subject: about.subject, menuOpen: false, backTo: from, openAt: about.time ?? null,
      ...(about.path && { path: about.path }), ...(about.pdf && { pdf: about.pdf }), ...(about.liveId && { liveId: about.liveId }),
    }),
    toggleTask: (id) => setTasks((all) => all.map((t) => (t.id === id ? { ...t, done: !t.done } : t))),
    addTask: (title, day) => setTasks((all) => [...all, { id: Date.now(), day, time: 'Any time', title, s: current.id, kind: 'my task', done: false, pro: false }]),
    chooseCourse: (id) => set({ courseId: id, screen: 'home', subject: 'all', path: [0, 0, 0], sent: [], about: null, chatSubject: 'phys', requested: '', firstCourse: false }),
    openChapter: (id, index) => set({ screen: 'chapter', subject: id, path: [index, 0, 0], menuOpen: false }),
    /** screen: 'lesson' (video), 'notes' or 'practice' (quiz) */
    openLesson: (id, path, screen = 'lesson') => set((s) => ({ screen, subject: id, path, menuOpen: false, openAt: null, last: { ...s.last, [`${s.courseId}.${id}`]: path } })),
    markDone: (kind, path) => set((s) => ({ done: { ...s.done, [`${keyOf(path)}.${kind}`]: true } })),
    isDone: (kind, path) => Boolean(state.done[`${keyOf(path)}.${kind}`]),
    savePosition: (key, seconds) => set((s) => ({ positions: { ...s.positions, [key]: seconds } })),
    toggleReminder: (id) => set((s) => { const key = `${s.courseId}.${id}`; return { reminders: { ...s.reminders, [key]: !s.reminders[key] } }; }),
    hasReminder: (id) => Boolean(state.reminders[`${courseId}.${id}`]),
    markPaid: () => set((s) => (s.payFor === 'resources'
      ? { resources: { ...s.resources, [s.courseId]: true }, requested: '' }
      : { paid: { ...s.paid, [s.courseId]: 'active' }, requested: '' })),
    openPdf: (pdf) => set({ screen: 'pdf', pdf }),
    signOut: () => set({ screen: 'welcome', signedIn: false, phone: '', menuOpen: false }),
  };
  return <Store.Provider value={value}>{children}</Store.Provider>;
}
