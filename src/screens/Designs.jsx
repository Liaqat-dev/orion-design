// Where the client swipes through the Home and card designs, picks one of each and sends the choice.
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Send, Share, SquarePlus, X } from 'lucide-react';
import { Button, cx, IconButton } from '../ui/basics.jsx';
import { useStatusBar } from '../ui/chrome.jsx';
import { useNav } from '../nav/navigation.jsx';
import { useStore } from '../store.jsx';
import { CARD_DESIGNS, VARIANTS } from '../data/home.js';
import { Segmented } from '../ui/fields.jsx';
import { useInstall } from '../install.js';

const SETS = {
  Home: { key: 'home', list: VARIANTS, dir: '/home/', word: 'Home design', note: 'Swipe to compare the Search home, for Deep Search and IOC.' },
  Cards: { key: 'cards', list: CARD_DESIGNS, dir: '/cards/', word: 'Card design', note: 'Swipe to compare the cards in modules, IOC and search.' },
};

export default function Designs({ start }) {
  useStatusBar('#F1F4F8');
  const nav = useNav();
  const store = useStore();
  const { home, cards, buttons, set, say } = store;
  const [part, setPart] = useState(start);
  const { key, list, dir, word, note } = SETS[part];
  const used = store[key];
  const [at, setAt] = useState(() => list.findIndex((v) => v.id === used));
  const box = useRef(null);
  const install = useInstall();
  const v = list[at] || list[0];
  const go = (i, behavior = 'smooth') => { const c = box.current.children[i]; box.current.scrollTo({ left: c.offsetLeft - (box.current.clientWidth - c.offsetWidth) / 2, behavior }); };
  useEffect(() => { go(list.findIndex((x) => x.id === used), 'instant'); }, [part]); // eslint-disable-line react-hooks/exhaustive-deps
  const onScroll = () => {
    const el = box.current, mid = el.scrollLeft + el.clientWidth / 2;
    const d = [...el.children].map((c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid));
    setAt(d.indexOf(Math.min(...d)));
  };
  const send = async () => {
    // the design on screen counts as the pick for its part. The other part is the one in use
    const h = VARIANTS.find((x) => x.id === (part === 'Home' ? v.id : home)), c = CARD_DESIGNS.find((x) => x.id === (part === 'Cards' ? v.id : cards));
    const text = `My picks for the Orion app: Home design ${h.id} (${h.name}) and card design ${c.id} (${c.name}).`;
    const url = `${location.origin}/?home=${h.id}&cards=${c.id}`;
    if (navigator.share) { try { await navigator.share({ title: 'Orion design picks', text, url }); } catch { /* closed without sending */ } return; }
    try { await navigator.clipboard.writeText(`${text} ${url}`); say('Copied. Paste it into a message'); } catch { say('Your browser blocked copying'); }
  };
  return (
    <div className="screen designs">
      <div className="scroll">
        <div className="designs-top"><div className="grow"><h1>Designs</h1><p>{note}</p></div><IconButton label="Close" onClick={nav.back}><X size={24} strokeWidth={1.75} /></IconButton></div>
        <div className="parts"><Segmented options={['Home', 'Cards']} value={part} onChange={setPart} /></div>
        <div className="shots" key={part} ref={box} onScroll={onScroll}>
          {list.map((x, i) => (
            <button key={x.id} type="button" className={cx('shot', i === at && 'on')} aria-label={`Design ${x.id}, ${x.name}`} onClick={() => go(i)}>
              <img src={`${dir}${x.id}.webp`} alt="" width="390" height="780" draggable="false" />{x.id === used && <span><Check size={15} strokeWidth={3} />In use</span>}
            </button>
          ))}
        </div>
        <div className="letters">{list.map((x, i) => <button key={x.id} type="button" aria-label={`Show design ${x.id}`} aria-pressed={i === at} onClick={() => go(i)}>{x.id}</button>)}</div>
        <motion.div key={v.id} className="shot-text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }}><h2>{v.name}</h2><p>{v.note}</p></motion.div>
        <div className="designs-foot">
          <div className="pair even"><Button kind="secondary" onClick={send}><Send size={17} strokeWidth={2} />Send my picks</Button><Button onClick={() => { set({ [key]: v.id }); say(`${word} ${v.id} is in use`); nav.back(); }}>{v.id === used ? 'Keep' : 'Use'} design {v.id}</Button></div>
          <button type="button" className="text-btn" onClick={() => { set({ buttons: !buttons }); say(buttons ? 'Hidden. Bring them back from Account' : 'Shown again'); }}>{buttons ? 'Hide the design buttons' : 'Show the design buttons'}</button>
          {install.can && <button type="button" className="install" onClick={install.ask}><SquarePlus size={20} strokeWidth={1.75} /><span><b>Install on this phone</b>Opens full screen, like an app</span></button>}
          {install.ios && <div className="install"><Share size={20} strokeWidth={1.75} /><span><b>Install on this iPhone</b>In Safari, tap Share, then Add to Home Screen</span></div>}
        </div>
      </div>
    </div>
  );
}
