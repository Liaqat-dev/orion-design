// One group, with more results loading as you scroll.
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { Loader, SkeletonCard, Stat } from '../ui/basics.jsx';
import { Screen, SearchBar, Top } from '../ui/chrome.jsx';
import { Cards } from '../ui/cards.jsx';
import { byDate } from '../ui/cardDesigns.jsx';
import { FilterSheet, matches, chipsOf } from '../ui/filters.jsx';
import { useOverlay } from '../nav/navigation.jsx';
import { useStore } from '../store.jsx';
import { find, GROUPS, Q } from '../data/records.js';

const CONF = { net: true, date: true };
export function BackToTop({ box }) {
  const [on, setOn] = useState(false);
  useEffect(() => { const el = box.current; const f = () => setOn(el.scrollTop > 700); el.addEventListener('scroll', f, { passive: true }); return () => el.removeEventListener('scroll', f); }, [box]);
  return <AnimatePresence>{on && <motion.button type="button" aria-label="Back to top" className="to-top" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} onClick={() => box.current.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={21} strokeWidth={2} /></motion.button>}</AnimatePresence>;
}

export default function Group({ id }) {
  const g = GROUPS.find((x) => x.id === id) || GROUPS[1];
  const { query, filters, setFilter } = useStore();
  const f = filters.deep;
  const [n, setN] = useState(4);
  const box = useRef(null), end = useRef(null);
  const ov = useOverlay();
  const ids = byDate(g.ids.map((x) => [g.kind, x])).map((x) => x[1]).filter((x) => matches(g.kind, find(g.kind, x), f, CONF));
  const count = chipsOf(f, CONF, () => {}).length;
  const total = count ? ids.length : g.n;
  const left = n < ids.length;
  useEffect(() => {
    if (!left) return;
    let t;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !t) t = setTimeout(() => setN((x) => x + 4), 900); }, { root: box.current, rootMargin: '0px 0px 80px' });
    io.observe(end.current);
    return () => { io.disconnect(); clearTimeout(t); };
  }, [n, left]);
  return (
    <Screen list scrollRef={box} floating={<BackToTop box={box} />}>
      <Top title={g.title} back><SearchBar scope="deep" value={query.deep || Q} count={count} onFilter={ov.show} /></Top>
      <Stat n={total} unit={`results for ${query.deep || Q}`} />
      <Cards items={ids.slice(0, n).map((x) => [g.kind, x])} />
      {left ? <div ref={end}><SkeletonCard /><div className="loading-more"><Loader /><b>Loading more, {Math.min(n, ids.length)} of {total}</b></div></div>
        : <div className="the-end"><h2>{total > ids.length ? 'End of the sample' : `That’s all ${total}`}</h2><p>{total > ids.length ? `This preview holds ${ids.length} of the ${total}.` : `No more results in ${g.title}.`}</p></div>}
      <FilterSheet ov={ov} over={g.title} conf={CONF} value={f} onApply={(x) => setFilter('deep', x)} />
    </Screen>
  );
}
