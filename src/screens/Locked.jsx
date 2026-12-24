import { useState } from 'react';
import { Button, Notice, World } from '../ui/basics.jsx';
import { Screen, Top } from '../ui/chrome.jsx';
import { Stats } from './home/variants.jsx';
import { useNav } from '../nav/navigation.jsx';

// `stats`: the Search home keeps its stats even when the search itself is locked
export default function Locked({ name, needs, stats }) {
  const nav = useNav();
  const [index, setIndex] = useState('General');
  return (
    <Screen bar="#E7EEF8" dock={stats ? 'Home' : undefined}>
      <div className="map-head"><Top title={name} tone="on-map" /><World fill={0} /></div>
      <div className="up"><Notice title={`${name} isn’t in your licence`} actions={<Button onClick={() => nav.jump('/home')}>Go to Deep Search</Button>}>{needs ? `It comes with ${needs}.` : 'It comes with Social mapper, OSINT advanced or Enterprise.'} Ask your administrator to change your licences.</Notice></div>
      {stats && <div className="locked-stats"><Stats index={index} setIndex={setIndex} /></div>}
    </Screen>
  );
}
