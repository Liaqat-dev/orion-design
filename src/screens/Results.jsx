import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, FingerprintPattern, Search } from 'lucide-react';
import { Button, Count, Heading, Loader, Notice, SkeletonCard, World } from '../ui/basics.jsx';
import { Tabs } from '../ui/fields.jsx';
import { Chips, Screen, SearchBar, Top } from '../ui/chrome.jsx';
import { Cards } from '../ui/cards.jsx';
import { byDate } from '../ui/cardDesigns.jsx';
import { chipsOf, EMPTY, FilterSheet, matches } from '../ui/filters.jsx';
import { useNav, useOverlay } from '../nav/navigation.jsx';
import { useStore } from '../store.jsx';
import { find, GROUPS, Q } from '../data/records.js';

export const DEEP = { net: true, date: true, pick: ['Platform', ['All', 'General Intelligence', 'Data Breach', 'Exploit', 'APT', 'Malware Bazaar', 'Marketplace', 'Social', 'Chat']] };
const NO_PICK = { net: true, date: true };
// the sample data only knows this company
export const known = (q) => /harbor ?lane/i.test(q) && !/laine/i.test(q);

export function useLoad(key, ms = 1100) {
  const [done, setDone] = useState(null);
  useEffect(() => { const t = setTimeout(() => setDone(key), ms); return () => clearTimeout(t); }, [key, ms]);
  return done !== key;
}
export const Action = ({ icon, children, ...p }) => <button type="button" className="action" {...p}>{icon}<span className="grow">{children}</span><ArrowRight size={20} strokeWidth={2} /></button>;
export function NoResults({ title, children, actions, top }) {
  return <><div className="map-head">{top}<World fill={0} /></div><div className="up"><Notice title={title}>{children}</Notice></div>{actions && <div className="actions">{actions}</div>}</>;
}

export default function Results() {
  const nav = useNav();
  const store = useStore();
  const q = store.query.deep || Q;
  const f = store.filters.deep;
  const setF = (x) => store.setFilter('deep', x);
  const [tab, setTab] = useState('All');
  const [more, setMore] = useState({});
  const ov = useOverlay();
  const loading = useLoad(JSON.stringify([q, f]), 1300);
  const chips = chipsOf(f, DEEP, setF);

  const groups = useMemo(() => GROUPS.filter((g) => f.pick === 'All' || g.platform === f.pick || (f.pick === 'Malware Bazaar' && g.id === 'actors')).map((g) => {
    const ids = byDate(g.ids.map((id) => [g.kind, id])).map((x) => x[1]).filter((id) => matches(g.kind, find(g.kind, id), f, NO_PICK));
    return { ...g, ids, n: chips.length ? ids.length : g.n };
  }).filter((g) => g.ids.length), [f, chips.length]);
  const total = groups.reduce((a, g) => a + g.n, 0);
  const shown = tab === 'All' || !groups.some((g) => g.tab === tab) ? groups : groups.filter((g) => g.tab === tab);

  const head = (tone, white) => <><Top title="Deep Search" tone={tone} /><SearchBar scope="deep" value={q} count={chips.length} className={white ? 'white' : undefined} onFilter={ov.show} onClear={() => { store.search('deep', ''); nav.back(); }} /><Chips items={chips} /></>;
  const sheet = <FilterSheet key="filters" ov={ov} over="Deep Search" conf={DEEP} value={f} onApply={setF} />;

  if (loading) return <Screen list>{head()}<div className="searching"><Loader /><b>Searching ten groups</b></div><div className="cards"><SkeletonCard /><SkeletonCard /><SkeletonCard /></div>{sheet}</Screen>;
  if (!known(q)) return (
    <Screen bar="#E7EEF8"><NoResults top={head('on-map', true)} title={<>Nothing out there for {q}</>} actions={<><Action icon={<Search size={20} strokeWidth={1.75} />} onClick={() => store.search('deep', Q)}>Try {Q}</Action><Action icon={<FingerprintPattern size={20} strokeWidth={1.75} />} onClick={() => { store.search('ioc', q); nav.push('/ioc/results'); }}>Look it up in IOC</Action></>}>Check the spelling, or search for part of the name.</NoResults>{sheet}</Screen>
  );
  if (!groups.length) return (
    <Screen bar="#E7EEF8"><NoResults top={head('on-map', true)} title="The filters hid everything" actions={<>{chips.map(([l, off]) => <Action key={l} onClick={off}>Remove {l}</Action>)}<Action onClick={() => setF(EMPTY)}>Clear all filters</Action></>}>Without them, this search has 73 results.</NoResults>{sheet}</Screen>
  );
  const big = [...groups].sort((a, b) => b.n - a.n).slice(0, 2);
  const rest = total - big.reduce((a, g) => a + g.n, 0);
  return (
    <Screen list>
      {head()}
      <Tabs className="stick" items={['All', ...groups.map((g) => [g.tab, g.n])]} value={shown === groups ? 'All' : tab} onChange={setTab} />
      {shown === groups && (
        <div className="total"><div className="num n44">{total}</div><small>results for {q}, in {groups.length === 10 ? 'ten' : groups.length} group{groups.length === 1 ? '' : 's'}</small>
          <div className="shares">{big.map((g) => <div key={g.id}><b>{g.n}</b><small>{g.tab}</small></div>)}{rest > 0 && <div><b>{rest}</b><small>All others</small></div>}</div></div>
      )}
      {shown.map((g) => {
        const n = more[g.id] ? 4 : store.cards === '3' ? 3 : 2; // the timeline is short, so there is room for one more
        return (
          <section key={g.id} className="results">
            <Heading right={<Count n={g.n} unit={g.n === 1 ? 'result' : 'results'} />}>{g.title}</Heading>
            <Cards items={g.ids.slice(0, n).map((id) => [g.kind, id])} />
            {g.n > 2 && <div className="pair tail">{g.ids.length > n && <Button kind="secondary" onClick={() => setMore({ ...more, [g.id]: true })}>See more</Button>}<Button kind="secondary" className="blue" onClick={() => nav.push(`/group/${g.id}`)}>Explore all {g.n}</Button></div>}
          </section>
        );
      })}
      {sheet}
    </Screen>
  );
}
