// IOC results: stealer logs and threats. The home before a search is in Home.jsx.
import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, SlidersHorizontal } from 'lucide-react';
import { Loader, Notice, SkeletonCard } from '../ui/basics.jsx';
import { Tabs } from '../ui/fields.jsx';
import { Chips, Screen, SearchBar, Top } from '../ui/chrome.jsx';
import { Cards } from '../ui/cards.jsx';
import { chipsOf, FilterSheet, matches } from '../ui/filters.jsx';
import { useNav, useOverlay } from '../nav/navigation.jsx';
import { useStore } from '../store.jsx';
import { find, Q } from '../data/records.js';
import { Action, known, NoResults, useLoad } from './Results.jsx';
import Locked from './Locked.jsx';

export const IOC = { match: true, date: true };
const STEALERS = ['login1', 'card1', 'session1', 'login2'], THREATS = ['threat1', 'threat2', 'threat3'];
export const REFINE = ['All', 'Password', 'Employer', 'Subdomain', 'Target'];
export const refined = (id, on) => on === 'All' || find('login', id).tags.includes(on);
export const EmptyRefine = ({ on, total, onAll }) => <div className="none-refine"><b>No records with {/^[AEIOU]/.test(on) ? 'an' : 'a'} {on.toLowerCase()}</b><button type="button" className="text-btn" onClick={onAll}>Show all {total}</button></div>;

export default function Ioc() {
  const nav = useNav();
  const { locked, query, search, filters, setFilter } = useStore();
  const f = filters.ioc;
  const setF = (x) => setFilter('ioc', x);
  const [tab, setTab] = useState('Stealers');
  const [on, setOn] = useState('All');
  const ov = useOverlay();
  // a query built from fields needs no text in the search bar
  const q = query.ioc || (f.rows.some((r) => r.value.trim()) ? '' : Q);
  const loading = useLoad(JSON.stringify([q, f]), 1100);
  if (locked) return <Locked name="IOC" stats />;

  const chips = chipsOf(f, IOC, setF);
  const keep = (kind, ids) => ids.filter((id) => matches(kind, find(kind, id), f, IOC));
  const s = keep('login', STEALERS), t = keep('threat', THREATS);
  const sheet = <FilterSheet key="filters" ov={ov} over="IOC" conf={IOC} value={f} onApply={setF} />;
  const head = (tone, white) => <><Top title="IOC" tone={tone} /><SearchBar scope="ioc" value={q} placeholder="Email, domain, IP or hash" count={chips.length} className={white ? 'white' : undefined} onFilter={ov.show} onClear={() => { search('ioc', ''); nav.back(); }} /><Chips items={chips} /></>;

  if (loading) return <Screen list>{head()}<div className="searching"><Loader /><b>Checking logs and threats</b></div><div className="cards"><SkeletonCard /><SkeletonCard /><SkeletonCard /></div>{sheet}</Screen>;
  if (q && !known(q) && !/203\.0\.113/.test(q)) return (
    <Screen bar="#E7EEF8"><NoResults top={head('on-map', true)} title="No stealer or threat records" actions={<><Action icon={<Layers size={20} strokeWidth={1.75} />} onClick={() => { search('deep', q); nav.push('/results'); }}>Try Deep Search</Action><Action icon={<SlidersHorizontal size={20} strokeWidth={1.75} />} onClick={ov.show}>Build a search by field</Action></>}>{q} isn’t in any log or threat record we hold.</NoResults>{sheet}</Screen>
  );
  const counts = chips.length ? [s.length, t.length] : ['1,342', '87'];
  const list = s.filter((id) => refined(id, on));
  return (
    <Screen list>
      {head()}
      <div className="two">
        {['Stealers', 'Threats'].map((l, i) => <motion.button key={l} type="button" aria-pressed={tab === l} onClick={() => setTab(l)} initial={false} animate={{ backgroundColor: tab === l ? '#0E1A2E' : '#E7EEF8', color: tab === l ? '#FFFFFF' : '#0E1A2E' }} transition={{ duration: 0.2 }}><b>{counts[i]}</b><span>{l}</span></motion.button>)}
      </div>
      <motion.div key={tab} initial={{ opacity: 0, x: tab === 'Threats' ? 24 : -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.24 }}>
        {tab === 'Stealers' ? <>
          <Tabs className="refine" items={REFINE} value={on} onChange={setOn} />
          {list.length ? <Cards items={list.map((id) => ['login', id])} /> : <EmptyRefine on={on} total={counts[0]} onAll={() => setOn('All')} />}
        </> : t.length ? <Cards items={t.map((id) => ['threat', id])} /> : <Notice title="No threat records">Nothing here fits these filters.</Notice>}
      </motion.div>
      {sheet}
    </Screen>
  );
}
