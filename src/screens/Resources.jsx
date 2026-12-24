import { useState } from 'react';
import { useStore } from '../store.jsx';
import { topicsFor } from '../syllabus.js';
import { Icon, SubjectTile } from '../ui.jsx';

/** Main list: one row for each subject. */
export function ResourceSubjects() {
  const { subjects, inSubject, go } = useStore();
  return subjects.filter((s) => inSubject({ s: s.id })).map((s) => {
    const topics = s.chapters.reduce((n, c) => n + topicsFor(s.id, c).length, 0);
    return (
      <button key={s.id} type="button" className="task" aria-label={`${s.name} PDFs`} onClick={() => go('learn', { subject: s.id, learnTab: 'resources' })}>
        <SubjectTile id={s.id} /><span className="grow"><b>{s.name}</b><small>{1 + s.chapters.length + topics} PDFs, {s.chapters.length} chapters</small></span><span className="tap"><Icon name="next" size={20} /></span>
      </button>
    );
  });
}

function PdfRow({ title, detail, locked, pdf }) {
  const { openPdf, go } = useStore();
  return (
    <button type="button" className={`pdf-row${locked ? ' is-locked' : ''}`} aria-label={`${locked ? 'Locked' : 'Open'} PDF: ${title}`} onClick={() => (locked ? go('access') : openPdf(pdf))}>
      <Icon name="file" size={20} /><span className="grow"><b>{title}</b><small>{detail}</small></span><Icon name={locked ? 'lock' : 'next'} size={18} />
    </button>
  );
}

/** PDFs of one subject: the subject, then each chapter with its topics. */
export function ResourceChapters() {
  const { current, pdfsOpen, pdf } = useStore();
  // Coming back from a PDF, keep its chapter open.
  const [open, setOpen] = useState(() => Math.max(0, pdf?.subject === current.id ? current.chapters.indexOf(pdf.chapter) : 0));
  return (
    <div className="topics">
      <div className="topic-card"><PdfRow title={`${current.name} summary`} detail="Whole subject" locked={!pdfsOpen} pdf={{ subject: current.id }} /></div>
      {current.chapters.map((chapter, i) => {
        const locked = i > 0 && !pdfsOpen;
        return (
          <section key={chapter} className="topic-card">
            <h3><button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="grow"><b>{i + 1}. {chapter}</b><small>{topicsFor(current.id, chapter).length + 1} PDFs</small></span><Icon name={open === i ? 'up' : 'down'} size={20} />
            </button></h3>
            {open === i && <PdfRow title="Full chapter" detail={chapter} locked={locked} pdf={{ subject: current.id, chapter }} />}
            {open === i && topicsFor(current.id, chapter).map((t) => <PdfRow key={t.name} title={t.name} detail="Topic" locked={locked} pdf={{ subject: current.id, chapter, topic: t.name }} />)}
          </section>
        );
      })}
    </div>
  );
}
