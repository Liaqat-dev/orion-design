// One screen for all nine modules.
import { useRef, useState } from 'react';
import { Loader, Notice, SkeletonCard, Stat, Button } from '../ui/basics.jsx';
import { Tabs } from '../ui/fields.jsx';
import { Chips, Screen, SearchBar, Top } from '../ui/chrome.jsx';
import { Cards } from '../ui/cards.jsx';
import { chipsOf, EMPTY, FilterSheet, matches } from '../ui/filters.jsx';
import { useNav, useOverlay } from '../nav/navigation.jsx';
import { useStore } from '../store.jsx';
import { find } from '../data/records.js';
import { LOCKED, MODULES } from '../data/modules.js';
import { useLoad } from './Results.jsx';
import { EmptyRefine, REFINE, refined } from './Ioc.jsx';
import { BackToTop } from './Group.jsx';
import Locked from './Locked.jsx';

export default function Module({ id }) {
  const m = MODULES[id];
  const nav = useNav();
  const { locked, query, search } = useStore();
  const [f, setF] = useState(EMPTY);
  const [tab, setTab] = useState(m.tabs?.[0] || 'All');
  const [on, setOn] = useState('All');
  const box = useRef(null);
  const ov = useOverlay();
  const q = query[id];
  const loading = useLoad(JSON.stringify([id, q, f]), 800);
  if (locked && LOCKED[id]) return <Locked name={m.name} needs={LOCKED[id]} />;

  const chips = chipsOf(f, m.filters, setF);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = m.items.filter(([kind, x, t]) => {
    const r = find(kind, x);
    if (m.tabs && tab !== 'All' && t !== tab) return false;
    if (m.refine && !refined(x, on)) return false;
    const all = JSON.stringify(r).toLowerCase();
    return words.every((w) => all.includes(w.replace(/s$/, ''))) && matches(kind, r, f, m.filters);
  });
  const narrowed = chips.length || (q && !m.start) || (m.start && q !== m.start) || (m.tabs && tab !== m.tabs[0]) || on !== 'All' || !m.total;
  const n = narrowed ? list.length : m.total;
  return (
    <Screen list scrollRef={box} floating={<BackToTop box={box} />}>
      <Top title={m.name} />
      <SearchBar scope={id} value={q} placeholder={m.ph} count={chips.length} onFilter={ov.show} onClear={() => { search(id, ''); if (m.start) nav.push(`/search/${id}`, 'fade'); }} />
      <Chips items={chips} />
      {m.tabs && <Tabs className="stick" items={m.tabs} value={tab} onChange={setTab} />}
      {m.refine && <Tabs className="refine stick" items={REFINE} value={on} onChange={setOn} />}
      {loading ? <><div className="searching"><Loader /><b>Loading {m.unit}</b></div><div className="cards"><SkeletonCard /><SkeletonCard /></div></>
        : list.length ? <><Stat n={n} unit={on === 'Password' ? 'records with a password' : `${n === 1 ? { stories: 'story' }[m.unit] || m.unit.replace(/s$/, '') : m.unit}${chips.length ? ' with these filters' : ''}`} /><Cards items={list} legend /></>
        : m.refine && on !== 'All' && !chips.length ? <EmptyRefine on={on} total={m.total} onAll={() => setOn('All')} />
        : <Notice title={chips.length ? 'The filters hid everything' : 'Nothing here in the sample'} actions={<Button onClick={() => { setF(EMPTY); setTab(m.tabs?.[0] || 'All'); setOn('All'); search(id, m.start || ''); }}>Show everything</Button>}>{chips.length ? 'Remove one, or clear them all.' : `This preview has no ${m.unit} for ${q || tab}.`}</Notice>}
      <FilterSheet ov={ov} over={m.name} conf={m.filters} value={f} onApply={setF} />
    </Screen>
  );
}
