import { useEffect, useRef, useState } from 'react';
import { useStore } from '../store.jsx';
import { Header, Icon, ProfileButton, SubjectTile } from '../ui.jsx';

const REPLY = 'See the lesson from 18:04. It shows this step by step.';
const CHAT = {
  main: ['Why is the field zero inside a charged conductor?', 'The free charges move until they stop pushing each other. They end up on the surface, and their fields cancel inside.', REPLY],
  sslc: ['Why do the bulbs get dimmer when I add one more in series?', 'The total resistance goes up, so less current flows through every bulb.', REPLY],
};

export default function Doubts() {
  const { courseId, subjects, sent, set, go } = useStore();
  const [text, setText] = useState('');
  const end = useRef(null);
  useEffect(() => { if (sent.length) end.current?.scrollIntoView({ block: 'nearest' }); }, [sent.length]);

  const send = (message) => set({ sent: [...sent, message] });
  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    send(text.trim());
    setText('');
  };
  const messages = [
    ...CHAT[courseId === 'sslc' ? 'sslc' : 'main'].map((t, i) => ({ text: t, mine: i === 0, when: ['6:12 PM', '6:20 PM', '6:21 PM'][i] })),
    ...sent.map((t) => ({ text: t, mine: true, when: 'Sent now' })),
  ];
  return (
    <div className="doubts">
      <Header title="Physics faculty" back={() => go('home')}><ProfileButton /></Header>
      <div className="chat">
        <div className="topic"><SubjectTile id="phys" color="#ECE6FB" /><span className="grow"><small>About this lesson</small><b>{subjects[0].chapters[0]}</b></span></div>
        {messages.map((m, i) => <div key={i} className={`bubble${m.mine ? ' mine' : ''}`}><span>{m.text}</span><small>{m.when}</small></div>)}
        <div ref={end} />
      </div>
      <form onSubmit={submit}>
        <button type="button" className="round" aria-label="Send a photo" onClick={() => send('Photo of my working')}><Icon name="camera" /></button>
        <button type="button" className="round" aria-label="Send a voice note" onClick={() => send('Voice note, 0:12')}><Icon name="mic" /></button>
        <input id="doubt" className="field" aria-label="Your question" placeholder="Your question" autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="round dark" aria-label="Send"><Icon name="send" /></button>
      </form>
    </div>
  );
}
