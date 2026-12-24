import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { AskButton, Icon, SubjectArt, clock } from './ui.jsx';

const SPEEDS = [1, 1.25, 1.5, 2, 0.75];

/**
 * Plays an HLS (.m3u8) address. Nothing is downloaded until the student presses play.
 * clip { from, to } plays only that part, in seconds. The student can go back but not skip ahead.
 */
export default function VideoPlayer({ src, title, subject, live = false, startAt = 0, onPosition, onDone, clip, onClipEnd, onFail, onAsk }) {
  const box = useRef(null);
  const video = useRef(null);
  const hls = useRef(null);
  const savedAt = useRef(clip ? clip.from : startAt);
  const furthest = useRef(clip ? clip.from : 0);
  const [started, setStarted] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [time, setTime] = useState(clip ? clip.from : startAt);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [levels, setLevels] = useState([]);
  const [level, setLevel] = useState(-1);

  useEffect(() => {
    if (!started) return undefined;
    const el = video.current;
    const begin = () => el.play().catch(() => setWaiting(false)); // the browser may ask for another tap
    setFailed(false);
    setWaiting(true);
    if (Hls.isSupported()) {
      const player = new Hls({ startPosition: savedAt.current || -1 });
      hls.current = player;
      player.on(Hls.Events.MANIFEST_PARSED, () => { setLevels(player.levels.map((l) => l.height)); begin(); });
      player.on(Hls.Events.ERROR, (_, data) => { if (data.fatal) { player.destroy(); setFailed(true); setWaiting(false); onFail?.(); } });
      player.loadSource(src);
      player.attachMedia(el);
      return () => { hls.current = null; player.destroy(); };
    }
    // iPhone plays HLS by itself.
    const seek = () => { el.currentTime = savedAt.current; begin(); };
    const fail = () => { setFailed(true); setWaiting(false); onFail?.(); };
    el.addEventListener('loadedmetadata', seek, { once: true });
    el.addEventListener('error', fail);
    el.src = src;
    return () => { el.removeEventListener('loadedmetadata', seek); el.removeEventListener('error', fail); el.removeAttribute('src'); el.load(); };
  }, [started, src, attempt]);

  const save = (seconds) => { savedAt.current = seconds; onPosition?.(seconds); };
  const onTime = () => {
    const now = video.current.currentTime;
    if (clip) {
      furthest.current = Math.max(furthest.current, Math.min(now, clip.to));
      setTime(Math.max(clip.from, Math.min(now, clip.to)));
      if (now >= clip.to && !video.current.paused) { video.current.pause(); onClipEnd?.(); }
      return;
    }
    setTime(now);
    if (Math.abs(now - savedAt.current) >= 5) save(now);
    if (!live && duration && now / duration > 0.9) onDone?.();
  };
  const toggle = () => {
    if (!started) setStarted(true);
    else if (video.current.paused) {
      if (clip && video.current.currentTime >= clip.to - 0.2) video.current.currentTime = clip.from; // watch again
      video.current.play().catch(() => {});
    }
    else video.current.pause();
  };
  const from = clip ? clip.from : 0;
  const length = clip ? clip.to - clip.from : duration;
  const jump = (to) => { video.current.currentTime = Math.max(from, Math.min(to, clip ? furthest.current : duration)); setTime(video.current.currentTime); };
  const nextSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    video.current.playbackRate = next;
    setSpeed(next);
  };
  const fullScreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.current.requestFullscreen) box.current.requestFullscreen().catch(() => {});
    else video.current.webkitEnterFullscreen?.();
  };

  const ask = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    if (started && !live) save(time);
    onAsk(live ? undefined : Math.floor(time) || undefined);
  };

  return (
    <div className="video-box" ref={box}>
      <div className={`video${started ? ' is-started' : ''}`} style={{ background: started ? undefined : subject.color }}>
        {!started && <SubjectArt id={subject.id} size={210} />}
        <video ref={video} playsInline aria-label={title} hidden={!started} onClick={toggle}
          onPlaying={() => { setPlaying(true); setWaiting(false); }} onWaiting={() => setWaiting(true)}
          onPause={() => { setPlaying(false); setWaiting(false); if (!clip) save(video.current.currentTime); }} onTimeUpdate={onTime}
          onDurationChange={() => { if (Number.isFinite(video.current.duration)) setDuration(video.current.duration); }} />
        {live && <span className="live-tag">Live</span>}
        {failed ? (
          <div className="video-message" role="alert"><p>The video did not load. Check your internet connection.</p><button type="button" className="pill light" onClick={() => setAttempt(attempt + 1)}>Try again</button></div>
        ) : waiting ? <div className="video-message" role="status">Loading video</div>
          : !playing && <button type="button" className="big-play" aria-label={`Play ${title}`} onClick={toggle}><Icon name="play" size={30} /></button>}
        {onAsk && <AskButton onClick={ask} />}
      </div>
      {started && !failed && (
        <div className="controls">
          <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}><Icon name={playing ? 'pause' : 'play'} size={20} weight={2.4} /></button>
          {live ? <span className="grow">Live now</span> : (
            <>
              <button type="button" aria-label="Back 10 seconds" onClick={() => jump(time - 10)}><Icon name="replay" size={20} /></button>
              <input type="range" aria-label="Position" aria-valuetext={clock(time - from)} min={from} max={from + (length || 1)} step="1" value={Math.min(time, from + (length || 1))} onChange={(e) => jump(Number(e.target.value))} />
              <small>{clock(time - from)} / {clock(length)}</small>
              <button type="button" aria-label={`Speed ${speed}`} onClick={nextSpeed}>{speed}x</button>
            </>
          )}
          {levels.length > 1 && (
            <select aria-label="Quality" value={level} onChange={(e) => { const v = Number(e.target.value); setLevel(v); if (hls.current) hls.current.currentLevel = v; }}>
              <option value="-1">Auto</option>
              {levels.map((h, i) => <option key={i} value={i}>{h}p</option>)}
            </select>
          )}
          <button type="button" aria-label="Full screen" onClick={fullScreen}><Icon name="full" size={20} /></button>
        </div>
      )}
    </div>
  );
}
