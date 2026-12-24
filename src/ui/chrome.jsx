// The parts around a screen: header, search bar, dock, side menu.
import { useEffect } from 'react';
import { ArrowLeft, Bell, CircleUser, FingerprintPattern, House, Layers, Lock, Menu as MenuIcon, Network, Search, SlidersHorizontal, Vault, X } from 'lucide-react';
import { cx, Icon, IconButton } from './basics.jsx';
import { Drawer } from './overlays.jsx';
import { useIsActive, useNav, useOverlay } from '../nav/navigation.jsx';
import { LOCKED, MODULES } from '../data/modules.js';
import { useStore } from '../store.jsx';
import { CardSwitch } from './cardDesigns.jsx';

// colours the phone's status bar to match the screen on top
export function useStatusBar(color = '#FFFFFF') {
  const active = useIsActive();
  useEffect(() => { if (active) document.querySelector('meta[name="theme-color"]').content = color; }, [active, color]);
}

// `list` marks screens that show cards: they get the card switch, and a grey page for the white boxes and tickets
export function Screen({ bar, dock, children, className, scrollRef, floating, list }) {
  const { cards } = useStore();
  const grey = list && (cards === '2' || cards === '4');
  useStatusBar(bar || (grey ? '#F1F4F8' : undefined));
  return (
    <div className={cx('screen', className, grey && 'grey', list && 'has-switch')}>
      <div className="scroll" ref={scrollRef}>{children}</div>
      {floating}
      {list && <CardSwitch />}
      {dock && <Dock on={dock} />}
    </div>
  );
}

export function Top({ title, back, current, tone, children, small }) {
  const nav = useNav();
  const menu = useOverlay();
  return (
    <>
      <header className={cx('top', tone, small && 'top-small')}>
        {back ? <IconButton label="Back" onClick={nav.back}><ArrowLeft size={23} strokeWidth={1.75} /></IconButton>
          : <IconButton label="Menu" onClick={menu.show}><MenuIcon size={23} strokeWidth={1.75} /></IconButton>}
        <h1>{title}</h1>
      </header>
      {children}
      {!back && <SideMenu ov={menu} current={current || title} />}
    </>
  );
}

// looks like the search field, opens the search screen
export function SearchBar({ scope, value, placeholder, count = 0, onFilter, onClear, className }) {
  const nav = useNav();
  return (
    <div className={cx('search', className)}>
      <button type="button" className="search-open" onClick={() => nav.push(`/search/${scope}`, 'fade')}>
        <Search size={20} strokeWidth={2} /><span className={value ? 'has' : undefined}>{value || placeholder}</span>
      </button>
      {value && onClear && <IconButton label="Clear search" className="search-x" onClick={onClear}><X size={17} strokeWidth={2} /></IconButton>}
      <i />
      <IconButton label={count ? `Filters, ${count} set` : 'Filters'} className={cx('search-f', count > 0 && 'set')} onClick={onFilter}><SlidersHorizontal size={20} strokeWidth={2} />{count > 0 && <b>{count}</b>}</IconButton>
    </div>
  );
}
export const Chips = ({ items }) => items.length > 0 && (
  <div className="chips">{items.map(([l, off]) => <button key={l} type="button" aria-label={`Remove filter ${l}`} onClick={off}>{l}<X size={15} strokeWidth={2} /></button>)}</div>
);

const DOCK = [['Home', House, '/home'], ['Intelligence', Network, '/tab/intelligence'], ['Vault', Vault, '/tab/vault'], ['Notifications', Bell, '/tab/notifications'], ['Account', CircleUser, '/account']];
export function Dock({ on }) {
  const nav = useNav();
  return (
    <nav className="dock" aria-label="Main">
      {DOCK.map(([l, I, to]) => (
        <button key={l} type="button" aria-current={l === on ? 'page' : undefined} onClick={() => l !== on && nav.jump(to)}><I size={23} strokeWidth={l === on ? 2.2 : 1.75} />{l}</button>
      ))}
    </nav>
  );
}

function SideMenu({ ov, current }) {
  const nav = useNav();
  const { locked } = useStore();
  const Item = ({ name, icon, to, lock }) => {
    const on = name === current;
    const needs = locked && lock;
    return (
      <button type="button" className={cx('menu-item', needs && 'locked')} aria-current={on ? 'page' : undefined} onClick={() => (on ? ov.hide() : nav.jump(to))}>
        {icon}<span className="grow">{name}{needs && <small>Needs {lock}</small>}</span>{needs && <Lock size={17} strokeWidth={2} />}
      </button>
    );
  };
  return (
    <Drawer ov={ov}>
      <div className="menu-brand"><img src="/logo-mark.png" alt="" width="36" height="36" /><b>Orion Intelligence</b></div>
      <h2>Search</h2>
      <Item name="Deep Search" icon={<Layers size={21} strokeWidth={1.75} />} to="/home" />
      <Item name="IOC" icon={<FingerprintPattern size={21} strokeWidth={1.75} />} to="/ioc" lock={LOCKED.ioc} />
      <h2>Modules</h2>
      {Object.entries(MODULES).map(([id, m]) => <Item key={id} name={m.name} icon={<Icon name={m.icon} size={21} />} to={`/module/${id}`} lock={LOCKED[id]} />)}
    </Drawer>
  );
}
