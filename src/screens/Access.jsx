import { useState } from 'react';
import { useStore } from '../store.jsx';
import { Header, Icon } from '../ui.jsx';

// [name, open on the free plan, open with resources only]
const ITEMS = [
  ['First chapter of each subject', true, false],
  ['Daily plan and doubts', true, false],
  ['Free live classes', true, false],
  ['PDFs for every chapter and topic', false, true],
  ['All videos, quizzes and notes', false, false],
  ['All live classes and recordings', false, false],
  ['Mock exams', false, false],
];
const TEXT = {
  Premium: 'Everything is open until 31 March 2027',
  Resources: 'All PDFs are open until 31 March 2027',
  Expired: 'Your subscription has ended. Contact our office to renew it.',
  Free: 'Contact our office to open more. It opens here as soon as they confirm.',
};
const CHOICES = [['Full course', 'Videos, quizzes, live classes and PDFs'], ['Resources only', 'PDFs for every subject, chapter and topic']];

/** Shows what is open. Never shows a price or a pay button: payment happens outside the app. */
export default function Access() {
  const { course, premium, resourcesOnly, planName, requested, set, go } = useStore();
  const [choice, setChoice] = useState('Full course');
  const isOpen = ([, free, pack]) => premium || (resourcesOnly ? pack : free);
  const items = resourcesOnly ? ITEMS.slice(3) : ITEMS;
  return (
    <div className="scroll">
      <Header title="Course and plan" back={() => go('home')} />
      <div className="body">
        <div className={`plan-card${premium || resourcesOnly ? ' is-premium' : ''}`}><span>{course.name}</span><strong>{planName}</strong><span>{TEXT[planName]}</span></div>
        <div>
          <h2 className="list-title">What is open</h2>
          {items.map((item) => <div key={item[0]} className={`perk${isOpen(item) ? '' : ' is-off'}`}><Icon name={isOpen(item) ? 'check' : 'lock'} size={20} /><span className="grow">{item[0]}</span><small>{isOpen(item) ? 'Open' : 'Locked'}</small></div>)}
        </div>
        {!premium && (requested ? (
          <p className="notice" role="status"><b>Request sent for {requested.toLowerCase()}.</b> Our office will contact you on your phone number.</p>
        ) : (
          <>
            {!resourcesOnly && (
              <div className="choices" role="group" aria-label="What do you want to open?">
                <h2>What do you want to open?</h2>
                {CHOICES.map(([name, detail]) => <button key={name} type="button" aria-pressed={name === choice} onClick={() => setChoice(name)}><b>{name}</b><small>{detail}</small></button>)}
              </div>
            )}
            <button type="button" className="pill" onClick={() => set({ requested: choice })}>{resourcesOnly ? 'Ask about the full course' : 'Ask the office to call me'}</button>
          </>
        ))}
      </div>
    </div>
  );
}
