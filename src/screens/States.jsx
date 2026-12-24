// Screens that are hard to reach by tapping around: waiting, empty, errors, other accounts.
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Bone, Button, Notice, World } from '../ui/basics.jsx';
import { Tabs, Toggle } from '../ui/fields.jsx';
import { Chips, Screen, SearchBar, Top } from '../ui/chrome.jsx';
import { useNav } from '../nav/navigation.jsx';
import { useStore } from '../store.jsx';
import { Q } from '../data/records.js';
import Account from './Account.jsx';
import { Action, NoResults } from './Results.jsx';

const LIST = [
  ['Waiting', [['wait-deep', 'Deep Search, long wait'], ['wait-ioc', 'IOC, long wait'], ['wait-stealer', 'Stealerlogs, long wait'], ['home-loading', 'Home while it loads']]],
  ['No results', [['none', 'Nothing found'], ['none-filters', 'Filters hid everything']]],
  ['Errors', [['failed', 'Search failed'], ['timeout', 'No answer in three minutes'], ['offline', 'No connection'], ['report', 'Report didn’t open'], ['home-failed', 'Home didn’t load']]],
  ['Accounts', [['admin', 'Admin, one licence'], ['demo', 'Demo, no licences']]],
];
export function StateList() {
  const nav = useNav();
  const { locked, set } = useStore();
  return (
    <Screen><Top title="Other screens" back />
      {LIST.map(([h, l]) => <section key={h} className="set-group"><h2>{h}</h2>{l.map(([id, name]) => <button key={id} type="button" className="set-row" onClick={() => nav.push(`/screen/${id}`)}><span className="grow">{name}</span><ArrowRight size={19} strokeWidth={2} /></button>)}</section>)}
      <section className="set-group"><h2>Licence</h2><div className="set-row"><span className="grow">Limited licence<small>Locks IOC, Stealerlogs and Actors in the menu</small></span><Toggle label="Limited licence" value={locked} onChange={(v) => set({ locked: v })} /></div></section>
    </Screen>
  );
}

const WAITS = {
  'wait-deep': ['Deep Search', 'Asking ten sources about harborlane.example', 'Some are asked live, and dark web sites answer slowly. Everything appears together when the last one is done.', ['Tap Explore on a group to see all its results.', 'Dark web links are copied, not opened, because a phone browser can’t load them.', 'Set a date range in the filters to look at one incident.']],
  'wait-ioc': ['IOC', 'Checking stealer logs and threat records', 'Two searches run for harborlane.example: leaked logins, and every place it is mentioned. A common domain can match thousands of lines.', ['Tap any value in a record to copy it.', 'Join fields with And or Or in the filters to narrow a long list.', 'Passwords stay hidden until you confirm.']],
  'wait-stealer': ['Stealerlogs', 'Reading the stealer logs', 'Every line that mentions harborlane.example is checked.', ['Refine by Password to keep only records that contain one.', 'Password length and characters can be set in the filters.', 'Record details hold the raw line from the log.']],
};
const SPEED = 6; // the preview runs the three minutes six times faster
function Wait({ id }) {
  const [title, first, why, tips] = WAITS[id];
  const nav = useNav();
  const [sec, setSec] = useState(0);
  const [tip, setTip] = useState(0);
  useEffect(() => { const t = setInterval(() => setSec((s) => Math.min(180, s + 1)), 1000 / SPEED); return () => clearInterval(t); }, []);
  useEffect(() => { if (sec >= 180) nav.replace('/screen/timeout'); }, [sec, nav]);
  const late = sec >= 120;
  return (
    <Screen bar="#E7EEF8" className="wait">
      <div className="map-head"><Top title={title} back tone="on-map" /><SearchBar className="white" scope="deep" value={Q} />
        <div className="clock"><b><i>{Math.floor(sec / 60)}</i>:<i>{Math.floor((sec % 60) / 10)}</i><i>{sec % 10}</i></b><small>of 3:00 at most (sped up here)</small></div><World fill={sec / 180} /></div>
      <div className="up wait-text"><h2>{late ? 'Still reading. It hasn’t stopped.' : first}</h2><p>{late ? 'This is taking longer than usual. If there is no answer by 3:00 you can try again or narrow the dates.' : why}</p>
        <div className="tip"><div className="line"><small className="grow">While you wait</small><button type="button" className="text-btn" onClick={() => setTip((tip + 1) % tips.length)}>Next tip</button></div><p>{tips[tip]}</p></div>
        <Button kind="secondary" onClick={nav.back}>Cancel search</Button></div>
    </Screen>
  );
}
const ERR = {
  failed: ['Deep Search', 'The search broke', 'Something went wrong on our side. Your search and filters are still here.', Q],
  timeout: ['Stealerlogs', 'No answer after three minutes', 'The logs took too long to read. Try again, or set a shorter date range so there is less to go through.', Q, 1],
  offline: ['News and Feed', 'You’re offline', 'Check your connection, then try again.', ''],
  report: ['Report', 'The report didn’t open', 'The server didn’t answer. The result is still in your list.'],
};
export function StateScreen({ id }) {
  const nav = useNav();
  const { say } = useStore();
  if (WAITS[id]) return <Wait id={id} />;
  if (id === 'admin' || id === 'demo') return <Account who={id} asPage />;
  const again = () => say('In the real app this tries again');
  if (id === 'none') return <Screen bar="#E7EEF8"><NoResults top={<><Top title="Deep Search" back tone="on-map" /><SearchBar className="white" scope="deep" value="harborlaine.example" /></>} title="Nothing out there for harborlaine.example" actions={<><Action onClick={nav.back}>Try harborlane.example</Action><Action onClick={nav.back}>Look it up in IOC</Action></>}>Check the spelling, or search for part of the name.</NoResults></Screen>;
  if (id === 'none-filters') return <Screen bar="#E7EEF8"><NoResults top={<><Top title="Deep Search" back tone="on-map" /><SearchBar className="white" scope="deep" value={Q} count={2} /><Chips items={[['I2P', nav.back], ['1 to 18 Dec 2026', nav.back]]} /></>} title="The filters hid everything" actions={['Remove I2P', 'Remove the date range', 'Clear all filters'].map((l) => <Action key={l} onClick={nav.back}>{l}</Action>)}>Without them, this search has 73 results.</NoResults></Screen>;
  if (id === 'home-loading') return <Screen bar="#E7EEF8"><div className="map-head"><Top title="Deep Search" back tone="on-map" /><SearchBar className="white" scope="deep" placeholder="Company, domain, person, CVE…" /><World fill={0} className="pulse" /></div><div className="up home-bones"><div className="pile">{[0, 1, 2].map((i) => <div key={i} className="pile-card" style={{ top: i * 56 }}><Bone w={96} h={18} />{i === 2 && <><Bone w={240} h={46} /><Bone w={200} h={13} /></>}</div>)}</div></div></Screen>;
  if (id === 'home-failed') return <Screen bar="#E7EEF8"><div className="map-head"><Top title="Deep Search" back tone="on-map" /><SearchBar className="white" scope="deep" placeholder="Company, domain, person, CVE…" /><World fill={0} /></div><div className="up"><Notice title="Insights didn’t load" actions={<Button onClick={again}>Try again</Button>}>The server took too long to answer. You can still search.</Notice></div></Screen>;
  const [title, h, text, q, lit] = ERR[id] || ERR.failed;
  return (
    <Screen bar="#E7EEF8">
      <div className="map-head"><Top title={title} back tone="on-map" small={id === 'report'} />{q != null && <SearchBar className="white" scope="deep" value={q} placeholder="Headline, company or keyword" />}{id === 'offline' && <Tabs className="on-map" items={['News', 'Tracking']} value="News" onChange={() => {}} />}<World fill={lit || 0} /></div>
      <div className="up"><Notice title={h} actions={<><Button onClick={again}>Try again</Button>{id === 'timeout' && <Button kind="secondary" onClick={nav.back}>Set dates</Button>}{id === 'report' && <Button kind="secondary" onClick={nav.back}>Back to results</Button>}</>}>{text}</Notice></div>
    </Screen>
  );
}
