import { memo, useMemo } from 'react';
import { Biohazard, Braces, Building2, Bug, Calendar, Cookie, CreditCard, Database, FileText, Flag, Globe, KeyRound, Languages, Link, MessagesSquare, Newspaper, ShieldAlert, Store, UsersRound, VenetianMask, Waypoints, Copy, Table2 } from 'lucide-react';
import { useStore } from '../store.jsx';
import WORLD from '../data/world.js';

export const cx = (...a) => a.filter(Boolean).join(' ');

const ICONS = { languages: Languages, flag: Flag, building: Building2, link: Link, globe: Globe, calendar: Calendar, file: FileText, users: UsersRound, database: Database, store: Store, shield: ShieldAlert, messages: MessagesSquare, bug: Bug, biohazard: Biohazard, newspaper: Newspaper, key: KeyRound, card: CreditCard, cookie: Cookie, Onion: VenetianMask, I2P: Waypoints, Clearnet: Globe, pdf: FileText, json: Braces, csv: Table2 };
export function Icon({ name, size = 22, ...p }) {
  const I = ICONS[name];
  return <I size={size} strokeWidth={1.75} aria-hidden="true" {...p} />;
}

// the world in dots. fill: how much of it is lit, from left to right
const DOTS = WORLD.match(/M[^M]+/g);
export const World = memo(function World({ fill = 1, className, on = 'var(--blue)', off = '#B7C9E4', stroke = 3.3 }) {
  const [lit, rest] = useMemo(() => {
    const cut = 14 + fill * 360, a = [], b = [];
    for (const d of DOTS) (parseFloat(d.slice(1)) <= cut ? a : b).push(d);
    return [fill > 0 ? a.join('') : '', fill > 0 ? b.join('') : WORLD];
  }, [fill]);
  return (
    <svg className={cx('world', className)} viewBox="0 0 390 206" fill="none" strokeWidth={stroke} strokeLinecap="round" aria-hidden="true">
      {rest && <path d={rest} stroke={off} />}
      {lit && <path d={lit} stroke={on} />}
    </svg>
  );
});

export const Button = ({ kind = 'primary', className, ...p }) => <button type="button" className={cx('btn', `btn-${kind}`, className)} {...p} />;
export const IconButton = ({ label, className, ...p }) => <button type="button" className={cx('icon-btn', className)} aria-label={label} {...p} />;
export function CopyButton({ value, label = 'Copy', className }) {
  const { copy } = useStore();
  return <IconButton label={label} className={cx('copy', className)} onClick={() => copy(value)}><Copy size={18} strokeWidth={1.75} /></IconButton>;
}

export const Dot = ({ kind }) => <span className={cx('dot', `dot-${kind.toLowerCase()}`)} />;
export const Net = ({ kind }) => <span className="fact"><Icon name={kind} size={17} />{kind}</span>;
export const Status = ({ kind }) => <span className="fact"><Dot kind={kind} />{kind}</span>;

// highlights the searched address inside a longer value
const NEEDLE = 'harborlane.example';
export function Mark({ children }) {
  const at = String(children).indexOf(NEEDLE);
  if (at < 0) return children;
  return <>{children.slice(0, at)}<mark>{NEEDLE}</mark>{children.slice(at + NEEDLE.length)}</>;
}

export const Heading = ({ children, right, className }) => <div className={cx('heading', className)}><h2>{children}</h2>{right}</div>;
export const Count = ({ n, unit }) => <span className="count"><b>{n}</b> {unit}</span>;
export const Stat = ({ n, unit }) => <div className="stat"><div className="stat-n">{n}</div><div className="stat-u">{unit}</div></div>;
export const Notice = ({ title, children, actions }) => (
  <div className="notice"><h2>{title}</h2><p>{children}</p>{actions && <div className="notice-actions">{actions}</div>}</div>
);
export const Loader = () => <span className="loader" aria-hidden="true"><i /><i /><i /></span>;
export const Bone = ({ w, h = 12, className }) => <span className={cx('bone', className)} style={{ width: w, height: h }} />;
export const SkeletonCard = () => (
  <div className="card dated"><div className="stack6"><Bone w={42} h={32} /><Bone w={28} /></div>
    <div className="stack11"><Bone w="40%" h={18} /><Bone w="92%" h={20} /><Bone w="60%" h={20} /><Bone w="100%" /><Bone w="70%" /><Bone w="50%" h={16} /></div></div>
);
// facts in two columns with hairlines. items: [label, value, {wide, mono, link}]
export function Spec({ items }) {
  let n = 0;
  return (
    <div className="spec">
      {items.map(([k, v, o = {}]) => {
        const right = !o.wide && n % 2 === 1;
        n += o.wide ? 2 : 1;
        return <div key={k} className={cx('spec-cell', o.wide && 'wide', right && 'right')}><span>{k}</span><div className={cx('spec-v', o.mono && 'mono', o.link && 'linkish')}>{v}</div></div>;
      })}
    </div>
  );
}
