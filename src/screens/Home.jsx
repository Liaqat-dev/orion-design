// The Search home: Deep Search and IOC. Both show the stats until a search is made.
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Palette } from 'lucide-react';
import { HOMES } from './home/variants.jsx';
import { Screen } from '../ui/chrome.jsx';
import { chipsOf, FilterSheet } from '../ui/filters.jsx';
import { DEEP } from './Results.jsx';
import { IOC } from './Ioc.jsx';
import Locked from './Locked.jsx';
import { useNav, useOverlay } from '../nav/navigation.jsx';
import { VARIANTS } from '../data/home.js';
import { useStore } from '../store.jsx';

const MODES = {
  deep: { title: 'Deep Search', placeholder: 'Company, domain, person, CVE…', conf: DEEP },
  ioc: { title: 'IOC', placeholder: 'Email, domain, IP or hash', conf: IOC },
};

export default function Home({ mode = 'deep' }) {
  const nav = useNav();
  const { home, buttons, locked, filters, setFilter } = useStore();
  const [index, setIndex] = useState('General');
  const ov = useOverlay();
  const { title, placeholder, conf } = MODES[mode];
  if (mode === 'ioc' && locked) return <Locked name="IOC" stats />;

  const f = filters[mode];
  const apply = (next) => {
    setFilter(mode, next);
    // a query built from fields is a search of its own. Other filters wait for the next search
    if (mode === 'ioc' && next.rows.some((r) => r.value.trim())) setTimeout(() => nav.push('/ioc/results'), 280);
  };
  const Body = HOMES[home];
  const v = VARIANTS.find((x) => x.id === home);
  return (
    <Screen bar={v.bar} dock="Home" floating={buttons && (
      <button type="button" className="design-chip" onClick={() => nav.push('/designs', 'modal')}><Palette size={17} strokeWidth={2} />Home design {v.id}<b>Change</b></button>
    )}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={home} className="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
          <Body index={index} setIndex={setIndex} title={title} search={{ scope: mode, placeholder, onFilter: ov.show, count: chipsOf(f, conf, () => {}).length }} />
        </motion.div>
      </AnimatePresence>
      <div className={buttons ? 'chip-room' : undefined} />
      <FilterSheet ov={ov} over={title} conf={conf} value={f} onApply={apply} />
    </Screen>
  );
}
