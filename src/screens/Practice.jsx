import { useEffect, useState } from 'react';
import { COINS } from '../data.js';
import { quizFor } from '../syllabus.js';
import { useStore } from '../store.jsx';
import { Bar, Header } from '../ui.jsx';
import VideoPlayer from '../VideoPlayer.jsx';

function Result({ questions, given, again }) {
  const { go, markDone, isDone, path } = useStore();
  const [earned] = useState(() => !isDone('quiz', path)); // coins only the first time
  useEffect(() => { markDone('quiz', path); }, []);
  const score = given.filter((g, i) => g === questions[i].ok).length;
  return (
    <div className="scroll">
      <Header title="Result" back={() => go('chapter')} />
      <div className="body">
        <div className="score"><span>You got</span><strong>{score} of {questions.length}</strong><span>{score === questions.length ? 'All correct. Try a harder set next.' : 'Wrong answers are saved in your mistake book, so you can try them again.'}</span>{earned && <b>+{COINS.quiz} coins</b>}</div>
        <div>
          <h2 className="list-title">Your answers</h2>
          {questions.map((q, i) => {
            const right = given[i] === q.ok;
            return <div key={q.text} className="review"><span className="grow"><b>{q.text}</b><small>Answer: {q.opts[q.ok]}</small></span><span className={`mark ${right ? 'right' : 'wrong'}`}>{right ? 'Right' : 'Wrong'}</span></div>;
          })}
        </div>
        <button type="button" className="pill" onClick={again}>Practise again</button>
      </div>
    </div>
  );
}

export default function Practice() {
  const { current, path, place, go } = useStore();
  const questions = quizFor(current.chapters, path[0]);
  const [given, setGiven] = useState([]);
  const [pick, setPick] = useState(null);
  const [checked, setChecked] = useState(false);
  const [watched, setWatched] = useState(false);
  const q = questions[given.length];
  if (!q) return <Result questions={questions} given={given} again={() => { setGiven([]); setWatched(false); }} />;

  const number = given.length + 1;
  const mustWatch = q.clip && !watched;
  const advance = () => {
    if (!checked) return setChecked(true);
    setGiven([...given, pick]);
    setPick(null);
    setChecked(false);
    setWatched(false);
  };
  const look = (i) => {
    if (checked && i === q.ok) return 'right';
    if (checked && i === pick) return 'wrong';
    return i === pick ? 'picked' : '';
  };
  return (
    <div className="scroll quiz">
      <Header title={`${place(path).name} quiz`} back={() => go('chapter')} />
      <div className="body fill">
        <div className="stack"><span>Question {number} of {questions.length}</span><Bar value={(number / questions.length) * 100} /></div>
        <h2 className="title">{q.text}</h2>
        {q.image && <img className="quiz-image" src={q.image} alt={q.alt} />}
        {q.clip && <VideoPlayer key={number} src={q.clip.src} clip={q.clip} title="clip" subject={current} onClipEnd={() => setWatched(true)} onFail={() => setWatched(true)} />}
        {mustWatch && <p>Watch the clip to the end, then answer.</p>}
        <div className="answers" role="group" aria-label="Answers">
          {q.opts.map((text, i) => (
            <button key={text} type="button" className={look(i)} aria-pressed={i === pick} disabled={checked || mustWatch} onClick={() => setPick(i)}>
              <i>{'ABCD'[i]}</i><span className="grow">{text}</span>
              {checked && i === q.ok && <b>Correct</b>}{checked && i === pick && i !== q.ok && <b>Your answer</b>}
            </button>
          ))}
        </div>
        {checked && <p role="status">{q.why}</p>}
        <button type="button" className="pill bottom" disabled={pick === null} onClick={advance}>
          {mustWatch ? 'Watch the clip first' : pick === null ? 'Choose an answer' : !checked ? 'Check answer' : number < questions.length ? 'Next question' : 'See result'}
        </button>
      </div>
    </div>
  );
}
