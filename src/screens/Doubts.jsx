import { useEffect, useRef, useState } from 'react';
import { SUBJECTS } from '../data.js';
import { useStore } from '../store.jsx';
import { Header, Icon, ProfileButton, clock } from '../ui.jsx';

const TYPES = { video: ['Video', 'play'], notes: ['Notes', 'notes'], pdf: ['PDF', 'file'], live: ['Live class', 'live'], recording: ['Class recording', 'live'] };
// Sample chat for Physics. path: the lesson it is about.
const SAMPLE = {
  main: { path: [0, 2, 1], ask: 'Why is the field zero inside a charged conductor?', answer: 'The free charges move until they stop pushing each other. They end up on the surface, and their fields cancel inside.' },
  sslc: { path: [0, 0, 0], ask: 'Why do the bulbs get dimmer when I add one more in series?', answer: 'The total resistance goes up, so less current flows through every bulb.' },
};

/** The video, PDF or class a message is about. A tap opens it, at the right time for a video. */
function Attached({ about, onOpen, pinned, onRemove }) {
  const [type, icon] = TYPES[about.type];
  const at = about.time ? ` at ${clock(about.time)}` : '';
  return (
    <div className={`attached${pinned ? ' is-pinned' : ''}`}>
      <button type="button" aria-label={`Open ${type}: ${about.title}${at}`} onClick={onOpen}>
        <span className="attached-icon" style={{ background: SUBJECTS[about.subject].color }}><Icon name={icon} size={18} weight={2} /></span>
        <span className="grow"><small>{type}{at}</small><b>{about.title}</b><small>{about.detail}</small></span>
        {!pinned && <Icon name="next" size={18} />}
      </button>
      {pinned && <button type="button" className="tap" aria-label="Remove pinned item" onClick={onRemove}><Icon name="close" size={18} /></button>}
    </div>
  );
}

/** The student's chat. With mentor, the same chat as the mentor sees it. */
export default function Doubts({ mentor = false }) {
  const { courseId, course, subjects, chatSubject, about, sent, place, set, go, openContent } = useStore();
  const [text, setText] = useState('');
  const end = useRef(null);
  const me = mentor ? 'mentor' : 'student';
  useEffect(() => { if (sent.length || about) end.current?.scrollIntoView({ block: 'nearest' }); }, [sent.length, about]);

  const send = (message) => {
    set({ sent: [...sent, { from: me, subject: chatSubject, text: message, about: mentor ? null : about }], ...(!mentor && { about: null }) });
    setText('');
  };
  const submit = (e) => {
    e.preventDefault();
    if (text.trim()) send(text.trim());
  };

  const sample = SAMPLE[courseId === 'sslc' ? 'sslc' : 'main'];
  const spot = place(sample.path, 'phys');
  const lesson = { type: 'video', subject: 'phys', title: spot.name, detail: `${spot.chapter}, ${spot.topic}`, path: sample.path };
  const messages = [
    ...(chatSubject === 'phys' ? [
      { from: 'student', text: sample.ask, when: '6:12 PM', about: { ...lesson, time: 130 } },
      { from: 'mentor', text: sample.answer, when: '6:20 PM' },
      { from: 'mentor', text: 'Watch this part again. It shows this step by step.', when: '6:21 PM', about: { ...lesson, time: 245 } },
    ] : []),
    ...sent.filter((m) => m.subject === chatSubject).map((m) => ({ ...m, when: 'Sent now' })),
  ];
  const faculty = `${SUBJECTS[chatSubject].name} faculty`;
  return (
    <div className="doubts">
      <Header title={mentor ? 'Aisha' : faculty} back={() => go(mentor ? 'doubts' : 'home')}>{mentor ? <span className="status active">Mentor view</span> : <ProfileButton />}</Header>
      {mentor && <p className="mentor-note">{course.name}, asking {faculty}</p>}
      <div className="chat-subjects" role="group" aria-label="Subject">
        {subjects.map((x) => <button key={x.id} type="button" aria-label={`${x.name} chat`} aria-pressed={x.id === chatSubject} style={x.id === chatSubject ? { background: x.color } : undefined} onClick={() => set({ chatSubject: x.id, about: about?.subject === x.id ? about : null })}>{x.short}</button>)}
      </div>
      <div className="chat">
        {messages.length === 0 && !about && <p className="empty">No messages yet. Ask your first doubt.</p>}
        {messages.map((m, i) => (
          <div key={i} className={`bubble${m.from === me ? ' mine' : ''}`}>
            {m.about && <Attached about={m.about} onOpen={() => openContent(m.about, mentor ? 'mentor' : 'doubts')} />}
            <span>{m.text}</span><small>{m.when}</small>
          </div>
        ))}
        <div ref={end} />
      </div>
      {!mentor && about && <Attached pinned about={about} onOpen={() => openContent(about, 'doubts')} onRemove={() => set({ about: null })} />}
      <form onSubmit={submit}>
        <button type="button" className="round" aria-label="Send a photo" onClick={() => send(mentor ? 'Photo of the solution' : 'Photo of my working')}><Icon name="camera" /></button>
        <button type="button" className="round" aria-label="Send a voice note" onClick={() => send('Voice note, 0:12')}><Icon name="mic" /></button>
        <input id="doubt" className="field" aria-label={mentor ? 'Your reply' : 'Your question'} placeholder={mentor ? 'Your reply' : 'Your question'} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="round dark" aria-label="Send"><Icon name="send" /></button>
      </form>
    </div>
  );
}
