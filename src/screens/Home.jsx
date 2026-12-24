import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Palette } from 'lucide-react';
import { HOMES } from './home/variants.jsx';
import { Screen } from '../ui/chrome.jsx';
import { chipsOf, EMPTY, FilterSheet } from '../ui/filters.jsx';
import { DEEP } from './Results.jsx';
import { useNav, useOverlay } from '../nav/navigation.jsx';
import { VARIANTS } from '../data/home.js';
import { useStore } from '../store.jsx';

export default function Home() {
  const nav = useNav();
  const store = useStore();
  const [index, setIndex] = useState('General');
  const ov = useOverlay();
  const f = store.deepFilter || EMPTY;
  const Body = HOMES[store.home];
  const v = VARIANTS.find((x) => x.id === store.home);
  return (
    <Screen bar={v.bar} dock="Home" floating={store.chip && (
      <button type="button" className="design-chip" onClick={() => nav.push('/designs', 'modal')}><Palette size={17} strokeWidth={2} />Home design {v.id}<b>Change</b></button>
    )}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={store.home} className="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
          <Body index={index} setIndex={setIndex} search={{ onFilter: ov.show, count: chipsOf(f, DEEP, () => {}).length }} />
        </motion.div>
      </AnimatePresence>
      <div className={store.chip ? 'chip-room' : undefined} />
      <FilterSheet ov={ov} over="Deep Search" conf={DEEP} value={f} onApply={(deepFilter) => store.set({ deepFilter })} />
    </Screen>
  );
}
