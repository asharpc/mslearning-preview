import { SUBJECTS } from '../data.js';
import { SAMPLE_HLS } from '../branding.js';
import { useStore } from '../store.jsx';
import { Header, Icon } from '../ui.jsx';
import VideoPlayer from '../VideoPlayer.jsx';

/** A live class, or the recording of a past one. */
export default function Watch() {
  const { lives, liveId, courseId, positions, savePosition, openAt, askAbout, goBack } = useStore();
  const item = lives.find((l) => l.id === liveId) || lives[0];
  const live = item.status === 'live';
  const key = `${courseId}.live.${item.id}`;
  const ask = (time) => askAbout({ type: live ? 'live' : 'recording', subject: item.s, title: item.title, detail: item.when, liveId: item.id, time });
  return (
    <div className="scroll">
      <Header title={live ? 'Live class' : 'Class recording'} back={() => goBack('live')} />
      <div className="body">
        <VideoPlayer src={SAMPLE_HLS} title={item.title} subject={{ ...SUBJECTS[item.s], id: item.s }} live={live}
          startAt={live ? 0 : openAt ?? positions[key] ?? 0} onAsk={ask} onPosition={live ? undefined : (s) => savePosition(key, s)} />
        <div className="stack"><h2 className="title">{item.title}</h2><span className="muted">{SUBJECTS[item.s].name}, {item.when}</span></div>
        <button type="button" className="pill light bordered" onClick={() => ask(live ? undefined : Math.floor(positions[key] || 0) || undefined)}><Icon name="doubts" size={20} />Ask a question</button>
      </div>
    </div>
  );
}
