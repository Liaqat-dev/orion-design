// What the app remembers. Saved on this phone only.
import { createContext, useContext, useMemo, useState, useCallback, useRef } from 'react';
import { CARD_DESIGNS, DEFAULT_CARDS, DEFAULT_HOME, VARIANTS } from './data/home.js';
import { MODULES } from './data/modules.js';
import { EMPTY } from './data/filters.js';

const KEY = 'orion-preview';
const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const start = () => {
  const old = saved();
  const asked = new URLSearchParams(location.search).get('home');
  const known = (id) => VARIANTS.find((v) => v.id.toLowerCase() === String(id).toLowerCase())?.id;
  const askedCards = new URLSearchParams(location.search).get('cards');
  const card = [askedCards, old.cards].find((n) => CARD_DESIGNS.some((c) => c.id === n)) || DEFAULT_CARDS;
  const first = { signedIn: false, buttons: true, locked: false, visible: true, ...old, cards: card, home: known(asked) || known(old.home) || DEFAULT_HOME };
  if (known(asked) || askedCards) try { localStorage.setItem(KEY, JSON.stringify(first)); } catch { /* private mode */ }
  return first;
};

const Store = createContext(null);
export const useStore = () => useContext(Store);

export function StoreProvider({ children }) {
  const [prefs, setPrefs] = useState(start);
  const [query, setQuery] = useState(() => ({ deep: '', ioc: '', ...Object.fromEntries(Object.entries(MODULES).map(([k, m]) => [k, m.start || ''])) }));
  const [filters, setFilters] = useState({ deep: EMPTY, ioc: EMPTY });
  const [toast, setToast] = useState(null);
  const timer = useRef();

  const set = useCallback((patch) => setPrefs((p) => {
    const next = { ...p, ...patch };
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode: just don't remember */ }
    return next;
  }), []);
  const say = useCallback((text) => {
    clearTimeout(timer.current);
    setToast({ text, id: Date.now() });
    timer.current = setTimeout(() => setToast(null), 2400);
  }, []);
  const copy = useCallback(async (text) => {
    try { await navigator.clipboard.writeText(text); say('Copied'); } catch { say('Your browser blocked copying'); }
  }, [say]);
  const search = useCallback((scope, q) => setQuery((all) => ({ ...all, [scope]: q })), []);

  const setFilter = useCallback((scope, f) => setFilters((all) => ({ ...all, [scope]: f })), []);

  const value = useMemo(() => ({ ...prefs, set, query, search, filters, setFilter, toast, say, copy }), [prefs, set, query, search, filters, setFilter, toast, say, copy]);
  return <Store.Provider value={value}>{children}</Store.Provider>;
}
export const NOT_HERE = 'Not part of this preview';
