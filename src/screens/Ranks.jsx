import { useState } from 'react';
import { COINS, leaderboard, ordinal } from '../data.js';
import { useStore } from '../store.jsx';
import { Header } from '../ui.jsx';

const COLORS = { 1: '#D9EC7C', 2: '#C9B8F5', 3: '#FFD0A1' };
const EARN = [['Finish a quiz', COINS.quiz], ['Watch a full video', COINS.video], ['Read the notes', COINS.notes]];

export default function Ranks() {
  const { done, go } = useStore();
  const [period, setPeriod] = useState('week');
  const list = leaderboard(period, done);
  const me = list.find((x) => x.me);
  const ahead = list[me.rank - 2];
  return (
    <div className="scroll">
      <Header title="Coins and rank" back={() => go('me')} />
      <div className="body">
        <div className="tabs" role="group" aria-label="Period">
          {[['week', 'This week'], ['all', 'All time']].map(([id, name]) => <button key={id} type="button" aria-pressed={id === period} onClick={() => setPeriod(id)}>{name}</button>)}
        </div>
        <div className="my-rank">
          <span><strong>{ordinal(me.rank)}</strong><small>in your batch</small></span><span><strong>{me.coins}</strong><small>coins</small></span>
          <p>{ahead ? `${ahead.coins - me.coins + 1} more coins to pass ${ahead.name}` : 'You are first in your batch'}</p>
        </div>
        <div className="podium">
          {[list[1], list[0], list[2]].map((x) => (
            <div key={x.rank}><b>{x.me ? 'You' : x.name}</b><small>{x.coins} coins</small><span className={`step-${x.rank}`} style={{ background: COLORS[x.rank] }}>{x.rank}</span></div>
          ))}
        </div>
        <ol className="rank-list" start="4">
          {list.slice(3).map((x) => <li key={x.name} className={x.me ? 'is-me' : ''}><span>{x.rank}</span><b className="grow">{x.me ? 'You' : x.name}</b><small>{x.coins} coins</small></li>)}
        </ol>
        <div><h2 className="list-title">How to earn coins</h2>{EARN.map(([name, coins]) => <div key={name} className="perk"><span className="grow">{name}</span><b>+{coins}</b></div>)}</div>
      </div>
    </div>
  );
}
