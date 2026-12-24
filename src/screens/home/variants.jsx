// The seven designs of the Search home, used by Deep Search and IOC.
// Each one gets the open index, a way to change it, and the title and search bar to show.
import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cx, Icon, World } from '../../ui/basics.jsx';
import { Segmented } from '../../ui/fields.jsx';
import { SearchBar, Top } from '../../ui/chrome.jsx';
import { HOME, INDEXES } from '../../data/home.js';

const move = { type: 'spring', stiffness: 380, damping: 36 };
const Head = ({ tone, title, search }) => <><Top title={title} tone={tone} /><SearchBar {...search} /></>;

// a number that slides to its next value
const Num = ({ v, className }) => (
  <div className={cx('num', className)}>
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span key={v} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.22 }}>{v}</motion.span>
    </AnimatePresence>
  </div>
);
const Row = ({ name, sub, value, icon }) => <div className="fig"><Icon name={icon} /><div className="grow"><b>{name}</b><small>{sub}</small></div><span>{value}</span></div>;
// tagged: 'share' shows 94%, 'docs' shows the document count, false leaves them out
function Figures({ index, tagged }) {
  const d = HOME[index];
  return (
    <motion.div key={index} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }}>
      {tagged && d.tagged.map((r) => (tagged === 'share' ? <Row key={r.name} {...r} sub={`${r.docs} documents`} value={r.share} /> : <Row key={r.name} {...r} sub={r.change} value={r.docs} />))}
      {d.counts.map((r) => <Row key={r.name} {...r} sub={r.change} />)}
      {d.facts.length > 0 && <div className="home-facts">{d.facts.map(([k, v]) => <div key={k}><b>{v}</b><small>{k}</small></div>)}</div>}
    </motion.div>
  );
}
const Shares = ({ index }) => <div className="shares">{HOME[index].top.map(([l, v]) => <div key={l} className={/%/.test(v) ? undefined : 'word'}><b>{v}</b><small>{l}</small></div>)}</div>;
const change = (d) => `documents, ${d.day} today, ${d.week} this week`;

// I: cards you swipe
function HomeI({ index, setIndex, title, search }) {
  const box = useRef(null);
  const byUser = useRef(false);
  useEffect(() => {
    const el = box.current, card = el.children[INDEXES.indexOf(index)];
    if (!byUser.current) el.scrollTo({ left: card.offsetLeft - 20, behavior: 'smooth' });
    byUser.current = false;
  }, [index]);
  const settle = () => {
    const el = box.current;
    const at = [...el.children].map((c) => Math.abs(c.offsetLeft - 20 - el.scrollLeft));
    let n = at.indexOf(Math.min(...at));
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) n = at.length - 1;
    if (INDEXES[n] !== index) { byUser.current = true; setIndex(INDEXES[n]); }
  };
  return (
    <>
      <Head title={title} search={search} />
      <div className="i-cards" ref={box} onScroll={settle}>
        {INDEXES.map((k) => (
          <button key={k} type="button" className={cx('i-card', k === index && 'on')} aria-pressed={k === index} onClick={() => setIndex(k)}>
            <h2>{k}</h2><div className="num n52">{HOME[k].total}</div><small>documents, {HOME[k].day} today</small>
            <World on={k === index ? 'var(--blue)' : '#A9B8CB'} stroke={3.5} /><Shares index={k} />
          </button>
        ))}
      </div>
      <div className="i-dots">{INDEXES.map((k) => <motion.i key={k} animate={{ width: k === index ? 20 : 6, backgroundColor: k === index ? '#0E1A2E' : '#CDD6E1' }} />)}</div>
      <div className="pad"><Figures index={index} /></div>
    </>
  );
}

// J: a pile of cards. The open one is always in front
function Pile({ index, setIndex }) {
  const back = INDEXES.filter((k) => k !== index).reverse();
  return (
    <div className="pile">
      {INDEXES.map((k) => {
        const at = k === index ? 2 : back.indexOf(k);
        const on = at === 2;
        return (
          <motion.button key={k} type="button" className="pile-card" aria-pressed={on} onClick={() => setIndex(k)} initial={false}
            style={{ zIndex: at }} animate={{ y: at * 56, backgroundColor: ['#E3E9F1', '#BFD3F1', '#0E1A2E'][at], color: on ? '#FFFFFF' : '#0E1A2E' }} transition={move}>
            <div className="line"><b className="grow">{k}</b><motion.b className="pile-n" animate={{ opacity: on ? 0 : 1 }}>{HOME[k].total}</motion.b></div>
            <motion.div className="pile-in" animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.2 }} aria-hidden={!on}><div className="num n58">{HOME[k].total}</div><small>{change(HOME[k])}</small><span className="grow" /><Shares index={k} /></motion.div>
          </motion.button>
        );
      })}
    </div>
  );
}
const HomeJ = ({ index, setIndex, title, search }) => <><Head title={title} search={search} /><div className="pad14"><Pile index={index} setIndex={setIndex} /></div><div className="pad"><Figures index={index} /></div></>;

// K and P: the map stays put and the list slides over it
function MapBehind({ index, setIndex, title, search, dark }) {
  return (
    <>
      <div className={cx('k-map', dark && 'dark')}>
        <Head title={title} tone={dark ? 'on-dark' : 'on-map'} search={{ ...search, className: 'white' }} />
        <Num v={HOME[index].total} className="n62" /><p>{`documents, ${HOME[index].day} today and ${HOME[index].week} this week`}</p>
        <World on={dark ? '#BFD3F1' : 'var(--blue)'} />
      </div>
      <div className="k-list"><Segmented options={INDEXES} value={index} onChange={setIndex} /><Figures index={index} tagged="share" /></div>
    </>
  );
}
const HomeK = (p) => <MapBehind {...p} />;
const HomeP = (p) => <MapBehind {...p} dark />;

// N: night map with the search bar on its edge
const HomeN = ({ index, setIndex, title, search }) => (
  <>
    <div className="n-map"><World on="#6F9BE0" stroke={3.2} /><Top title={title} tone="on-dark" /><div className="n-big"><Num v={HOME[index].total} className="n68" /><p>{change(HOME[index])}</p></div></div>
    <div className="n-search"><SearchBar className="edge" {...search} /></div>
    <div className="pad"><div className="n-tabs">{INDEXES.map((k) => <button key={k} type="button" aria-pressed={k === index} onClick={() => setIndex(k)}>{k}</button>)}</div><Figures index={index} tagged="share" /></div>
  </>
);

// O: a hand of cards
const POSE = [{ x: 22, y: 0, rotate: 4.5 }, { x: -2, y: 58, rotate: -3.5 }, { x: 0, y: 128, rotate: 0 }];
function HomeO({ index, setIndex, title, search }) {
  const back = INDEXES.filter((k) => k !== index).reverse();
  return (
    <>
      <Head title={title} search={search} />
      <div className="fan">
        {INDEXES.map((k) => {
          const at = k === index ? 2 : back.indexOf(k);
          const on = at === 2;
          return (
            <motion.button key={k} type="button" className="fan-card" aria-pressed={on} onClick={() => setIndex(k)} initial={false} style={{ zIndex: at }}
              animate={{ ...POSE[at], scale: on ? 1 : 0.93, backgroundColor: ['#0E1A2E', '#BFD3F1', '#E7EEF8'][at], color: at === 0 ? '#FFFFFF' : '#0E1A2E' }} transition={move}>
              <div className="line"><b className="grow">{k}</b><motion.b className="pile-n" animate={{ opacity: on ? 0 : 1 }}>{HOME[k].total}</motion.b></div>
              <motion.div className="pile-in" animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.2 }} aria-hidden={!on}><div className="num n58">{HOME[k].total}</div><small>documents, {HOME[k].day} today</small><World stroke={3.5} /><span className="grow" /><Shares index={k} /></motion.div>
            </motion.button>
          );
        })}
      </div>
      <div className="pad"><Figures index={index} /></div>
    </>
  );
}

// Mix: map on top, pile of cards on a white sheet
const HomeMix = ({ index, setIndex, title, search }) => (
  <>
    <div className="mix-map"><Head title={title} tone="on-map" search={{ ...search, className: 'white' }} /><World /></div>
    <div className="mix-sheet"><div className="pad14"><Pile index={index} setIndex={setIndex} /></div><div className="pad"><Figures index={index} tagged="docs" /></div></div>
  </>
);

// the stats alone, under a notice
export const Stats = ({ index, setIndex }) => <><div className="pad14"><Pile index={index} setIndex={setIndex} /></div><div className="pad"><Figures index={index} tagged="docs" /></div></>;

export const HOMES = { I: HomeI, J: HomeJ, K: HomeK, N: HomeN, O: HomeO, P: HomeP, Mix: HomeMix };
