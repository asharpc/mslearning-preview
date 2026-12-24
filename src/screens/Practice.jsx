import { useState } from 'react';
import { QUESTIONS } from '../data.js';
import { useStore } from '../store.jsx';
import { Bar, Header } from '../ui.jsx';

function Result({ questions, given, again }) {
  const { go } = useStore();
  const score = given.filter((g, i) => g === questions[i].ok).length;
  return (
    <div className="scroll">
      <Header title="Result" back={() => go('learn')} />
      <div className="body">
        <div className="score"><span>You got</span><strong>{score} of {questions.length}</strong><span>{score === questions.length ? 'All correct. Try a harder set next.' : 'Wrong answers are saved in your mistake book, so you can try them again.'}</span></div>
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
  const { courseId, subjects, go } = useStore();
  const questions = QUESTIONS[courseId === 'sslc' ? 'sslc' : 'main'];
  const [given, setGiven] = useState([]);
  const [pick, setPick] = useState(null);
  const [checked, setChecked] = useState(false);
  const q = questions[given.length];
  if (!q) return <Result questions={questions} given={given} again={() => setGiven([])} />;

  const number = given.length + 1;
  const advance = () => {
    if (!checked) return setChecked(true);
    setGiven([...given, pick]);
    setPick(null);
    setChecked(false);
  };
  const look = (i) => {
    if (checked && i === q.ok) return 'right';
    if (checked && i === pick) return 'wrong';
    return i === pick ? 'picked' : '';
  };
  return (
    <div className="scroll quiz">
      <Header title={`${subjects[0].chapters[0]} practice`} back={() => go('learn')} />
      <div className="body fill">
        <div className="stack"><span>Question {number} of {questions.length}</span><Bar value={(number / questions.length) * 100} /></div>
        <h2 className="title">{q.text}</h2>
        <div className="answers" role="group" aria-label="Answers">
          {q.opts.map((text, i) => (
            <button key={text} type="button" className={look(i)} aria-pressed={i === pick} disabled={checked} onClick={() => setPick(i)}>
              <i>{'ABCD'[i]}</i><span className="grow">{text}</span>
              {checked && i === q.ok && <b>Correct</b>}{checked && i === pick && i !== q.ok && <b>Your answer</b>}
            </button>
          ))}
        </div>
        {checked && <p role="status">{q.why}</p>}
        <button type="button" className="pill bottom" disabled={pick === null} onClick={advance}>
          {pick === null ? 'Choose an answer' : !checked ? 'Check answer' : number < questions.length ? 'Next question' : 'See result'}
        </button>
      </div>
    </div>
  );
}
