// Where the client swipes through the Home designs, picks one and sends the choice.
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Send, Share, SquarePlus, X } from 'lucide-react';
import { Button, cx, IconButton } from '../ui/basics.jsx';
import { useStatusBar } from '../ui/chrome.jsx';
import { useNav } from '../nav/navigation.jsx';
import { useStore } from '../store.jsx';
import { VARIANTS } from '../data/home.js';
import { useInstall } from '../install.js';

export default function Designs() {
  useStatusBar('#F1F4F8');
  const nav = useNav();
  const { home, chip, set, say } = useStore();
  const [at, setAt] = useState(() => VARIANTS.findIndex((v) => v.id === home));
  const box = useRef(null);
  const install = useInstall();
  const v = VARIANTS[at];
  const go = (i, behavior = 'smooth') => { const c = box.current.children[i]; box.current.scrollTo({ left: c.offsetLeft - (box.current.clientWidth - c.offsetWidth) / 2, behavior }); };
  useEffect(() => { go(at, 'instant'); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const onScroll = () => {
    const el = box.current, mid = el.scrollLeft + el.clientWidth / 2;
    const d = [...el.children].map((c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid));
    setAt(d.indexOf(Math.min(...d)));
  };
  const send = async () => {
    const text = `My pick for the Orion Home screen is design ${v.id}: ${v.name}.`;
    const url = `${location.origin}/?home=${v.id}`;
    if (navigator.share) { try { await navigator.share({ title: 'Orion Home design', text, url }); } catch { /* closed without sending */ } return; }
    try { await navigator.clipboard.writeText(`${text} ${url}`); say('Copied. Paste it into a message'); } catch { say('Your browser blocked copying'); }
  };
  return (
    <div className="screen designs">
      <div className="scroll">
        <div className="designs-top"><div className="grow"><h1>Home designs</h1><p>Swipe to compare. Everything else in the app stays the same.</p></div><IconButton label="Close" onClick={nav.back}><X size={24} strokeWidth={1.75} /></IconButton></div>
        <div className="shots" ref={box} onScroll={onScroll}>
          {VARIANTS.map((x, i) => (
            <button key={x.id} type="button" className={cx('shot', i === at && 'on')} aria-label={`Design ${x.id}, ${x.name}`} onClick={() => go(i)}>
              <img src={`/home/${x.id}.webp`} alt="" width="390" height="780" draggable="false" />{x.id === home && <span><Check size={15} strokeWidth={3} />In use</span>}
            </button>
          ))}
        </div>
        <div className="letters">{VARIANTS.map((x, i) => <button key={x.id} type="button" aria-label={`Show design ${x.id}`} aria-pressed={i === at} onClick={() => go(i)}>{x.id}</button>)}</div>
        <motion.div key={v.id} className="shot-text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }}><h2>{v.name}</h2><p>{v.note}</p></motion.div>
        <div className="designs-foot">
          <div className="pair even"><Button kind="secondary" onClick={send}><Send size={17} strokeWidth={2} />Send my pick</Button><Button onClick={() => { set({ home: v.id }); nav.back(); }}>{v.id === home ? 'Keep' : 'Use'} design {v.id}</Button></div>
          <button type="button" className="text-btn" onClick={() => { set({ chip: !chip }); say(chip ? 'Hidden. Find it again in Account' : 'Shown on Home'); }}>{chip ? 'Hide the button on Home' : 'Show the button on Home'}</button>
          {install.can && <button type="button" className="install" onClick={install.ask}><SquarePlus size={20} strokeWidth={1.75} /><span><b>Install on this phone</b>Opens full screen, like an app</span></button>}
          {install.ios && <div className="install"><Share size={20} strokeWidth={1.75} /><span><b>Install on this iPhone</b>In Safari, tap Share, then Add to Home Screen</span></div>}
        </div>
      </div>
    </div>
  );
}
