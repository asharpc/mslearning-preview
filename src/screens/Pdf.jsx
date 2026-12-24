import { SUBJECTS } from '../data.js';
import { makePdf } from '../make-pdf.js';
import { useStore } from '../store.jsx';
import { pointsFor, topicsFor } from '../syllabus.js';
import { AskButton, Header, Icon } from '../ui.jsx';

/** Shows a PDF's page and downloads it. The real app loads the uploaded file instead of making a sample. */
export default function Pdf() {
  const { pdf, course, resourcesOnly, askAbout, goBack } = useStore();
  const { subject, chapter, topic } = pdf;
  const name = SUBJECTS[subject].name;
  const title = topic || chapter || `${name} summary`;
  const contents = topic ? topicsFor(subject, chapter).find((t) => t.name === topic).subtopics
    : chapter ? topicsFor(subject, chapter).map((t) => t.name) : course.ch[subject];
  const points = chapter ? pointsFor(chapter) : [];
  const where = [course.name, name, topic && chapter].filter(Boolean).join(', ');
  const download = () => {
    const url = URL.createObjectURL(makePdf([['h', title], ['p', where], ['h2', 'In this PDF'], ...contents.map((c) => ['p', `- ${c}`]), ...(points.length ? [['h2', 'Key points'], ...points.map((x) => ['p', `- ${x}`])] : [])]));
    const link = Object.assign(document.createElement('a'), { href: url, download: `${title}.pdf` });
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <div className="scroll pdf-screen">
      <Header title="PDF" back={() => goBack('learn', { learnTab: 'resources' })} />
      <div className="body fill">
        <article className="page has-ask" style={{ borderColor: SUBJECTS[subject].deep }}>
          {!resourcesOnly && <AskButton onClick={() => askAbout({ type: 'pdf', subject, title, detail: [name, topic && chapter].filter(Boolean).join(', '), pdf })} />}
          <small>{where}</small><h2 className="title">{title}</h2>
          <h3>In this PDF</h3><ul>{contents.map((c) => <li key={c}>{c}</li>)}</ul>
          {points.length > 0 && <><h3>Key points</h3><ul>{points.map((x) => <li key={x}>{x}</li>)}</ul></>}
        </article>
        <button type="button" className="pill bottom with-icon" onClick={download}><Icon name="download" size={20} />Download PDF</button>
      </div>
    </div>
  );
}
