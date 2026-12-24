// A small native-style navigator.
// Every screen stays mounted under the next one, so going back is instant and keeps its scroll.
// Sheets, dialogs and the menu also live in the browser history: the phone's back button closes them first.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useIsPresent } from 'motion/react';

const Nav = createContext(null);
const Active = createContext(true);
export const useNav = () => useContext(Nav);
export const useIsActive = () => useContext(Active);

const EASE = [0.32, 0.72, 0, 1];
const slide = { duration: 0.42, ease: EASE };
const none = { duration: 0 };

// how a screen arrives, by mode: push (from the right), modal (from below), fade (menu, tabs, search)
const from = {
  push: { x: '100%', y: 0, opacity: 1 },
  modal: { x: 0, y: '100%', opacity: 1 },
  fade: { x: 0, y: 0, opacity: 0 },
};
// iOS draws its own swipe-back animation. When it does, ours is skipped.
let instant = false;
const variants = {
  enter: (mode) => from[mode],
  active: (mode) => ({ x: 0, y: 0, opacity: 1, transition: instant ? none : mode === 'fade' ? { duration: 0.2 } : slide }),
  under: () => ({ x: '-26%', y: 0, opacity: 1, transition: instant ? none : slide }),
  still: { x: 0, y: 0, opacity: 1 },
  leave: (mode) => ({ ...from[mode], transition: instant ? none : mode === 'fade' ? { duration: 0.16 } : { ...slide, duration: 0.36 } }),
};

let seq = 0;
const session = Math.random().toString(36).slice(2);
const entry = (path, mode = 'push') => ({ key: ++seq, path, mode });

export function Navigator({ first, home, render }) {
  const [stack, setStack] = useState(() => first.map((p) => entry(p, 'push')));
  const ref = useRef(stack);
  const overlays = useRef([]); // close functions, newest last
  const settle = useRef(null); // runs once the browser has finished stepping back

  const commit = useCallback((next) => { ref.current = next; setStack(next); }, []);
  const state = () => ({ s: session, d: ref.current.length + overlays.current.length });

  useEffect(() => {
    const all = ref.current;
    history.replaceState({ s: session, d: 1 }, '', all[0].path);
    all.slice(1).forEach((e, i) => history.pushState({ s: session, d: i + 2 }, '', e.path));

    const onPop = (e) => {
      if (settle.current) { const done = settle.current; settle.current = null; return done(); }
      instant = !!e.hasUAVisualTransition;
      const path = location.pathname + location.search;
      if (e.state?.s !== session) return commit(path === home ? [entry(home)] : [entry(home), entry(path)]);
      const want = e.state.d;
      let size = ref.current.length + overlays.current.length;
      if (want > size) return commit([...ref.current, entry(path)]);
      while (size > want && overlays.current.length) { overlays.current.pop()(); size--; }
      if (size > want) commit(ref.current.slice(0, Math.max(1, ref.current.length - (size - want))));
    };
    addEventListener('popstate', onPop);
    return () => removeEventListener('popstate', onPop);
  }, [commit, home]);

  const api = useMemo(() => {
    const closeAll = () => overlays.current.splice(0).forEach((close) => close());
    const size = () => ref.current.length + overlays.current.length;
    // make `path` sit at position `to` in the browser history, wherever we are now
    const place = (at, to, path) => {
      const mark = () => history.replaceState({ s: session, d: to }, '', path);
      if (at < to) history.pushState({ s: session, d: to }, '', path);
      else if (at === to) mark();
      else { settle.current = mark; history.go(to - at); }
    };
    return {
      push(path, mode = 'push') {
        if (ref.current[ref.current.length - 1].path === path) return; // double tap
        instant = false;
        const at = size();
        closeAll(); // leaving from inside a sheet or menu
        commit([...ref.current, entry(path, mode)]);
        place(at, ref.current.length, path);
      },
      replace(path, mode = 'fade') {
        instant = false;
        const at = size();
        closeAll();
        commit([...ref.current.slice(0, -1), entry(path, mode)]);
        place(at, ref.current.length, path);
      },
      // swap this screen for `path`, or step back if that is where we came from
      land(path) {
        if (ref.current[ref.current.length - 2]?.path === path) api.back(); else api.replace(path);
      },
      // open a place from the menu or the dock: always one step above Home
      jump(path) {
        instant = false;
        const at = size();
        closeAll();
        const base = ref.current[0].path === home ? ref.current[0] : entry(home, 'fade');
        commit(path === home ? [base] : [base, entry(path, 'fade')]);
        place(at, ref.current.length, path);
      },
      // start over: signing in or out
      reset(path) {
        instant = false;
        const at = size();
        closeAll();
        commit([entry(path, 'fade')]);
        place(at, 1, path);
      },
      back() {
        instant = false;
        if (size() > 1) history.back(); else api.reset(home);
      },
      hold(close) { instant = false; overlays.current.push(close); history.pushState(state(), '', location.href); },
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [commit, home]);

  const top = stack.length - 1;
  return (
    <Nav.Provider value={api}>
      <AnimatePresence initial={false}>
        {stack.map((e, i) => {
          const over = stack[i + 1];
          const pose = i === top ? 'active' : over.mode === 'push' ? 'under' : 'still';
          return (
            <Layer key={e.key} mode={e.mode} pose={pose} z={i} isTop={i === top}>
              {render(e.path)}
            </Layer>
          );
        })}
      </AnimatePresence>
    </Nav.Provider>
  );
}

function Layer({ mode, pose, z, isTop, children }) {
  const here = useIsPresent(); // false while it slides away: a second tap must not hit it
  return (
    <motion.div
      className="layer" style={{ zIndex: z }} inert={!isTop || !here}
      custom={mode} variants={variants}
      initial="enter" animate={pose} exit="leave"
    >
      <Active.Provider value={isTop}>{children}</Active.Provider>
    </motion.div>
  );
}

// open/close for anything that sits on top of a screen
export function useOverlay() {
  const nav = useNav();
  const [open, setOpen] = useState(false);
  const isOpen = useRef(false);
  const show = useCallback(() => {
    if (isOpen.current) return;
    isOpen.current = true;
    setOpen(true);
    nav.hold(() => { isOpen.current = false; setOpen(false); });
  }, [nav]);
  const hide = useCallback(() => { if (isOpen.current) nav.back(); }, [nav]);
  return { open, show, hide };
}
