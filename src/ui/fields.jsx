import { useId, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar as Cal, Check, ChevronDown, ChevronLeft, ChevronRight, CircleAlert, X } from 'lucide-react';
import { cx, IconButton } from './basics.jsx';

const quick = { type: 'spring', stiffness: 520, damping: 42 };

export function Segmented({ options, value, onChange, small }) {
  const id = useId();
  return (
    <div className={cx('segmented', small && 'small')} style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}>
          {o === value && <motion.span layoutId={id} className="seg-on" transition={quick} />}<span>{o}</span>
        </button>
      ))}
    </div>
  );
}
// a row of tabs that scrolls sideways. items: strings or [name, count]
export function Tabs({ items, value, onChange, className }) {
  const id = useId();
  return (
    <div className={cx('tabs', className)}>
      {items.map((it) => {
        const [l, n] = [].concat(it), on = l === value;
        return (
          <button key={l} type="button" aria-pressed={on} onClick={(e) => { onChange(l); e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }}>
            {on && <motion.span layoutId={id} className="tab-on" transition={quick} />}<span>{l}{n != null && <small>{n}</small>}</span>
          </button>
        );
      })}
    </div>
  );
}
export const Radios = ({ options, value, onChange, cols = 2 }) => (
  <div className={`radios cols${cols}`} role="radiogroup">
    {options.map((o) => <button key={o} type="button" role="radio" aria-checked={o === value} onClick={() => onChange(o)}><i />{o}</button>)}
  </div>
);
export const Checkbox = ({ label, value, onChange }) => <button type="button" role="checkbox" aria-checked={value} className="check" onClick={() => onChange(!value)}><i>{value && <Check size={15} strokeWidth={3} />}</i>{label}</button>;
export const Toggle = ({ label, value, onChange }) => <button type="button" role="switch" aria-checked={value} aria-label={label} className="toggle" onClick={() => onChange(!value)}><motion.i layout transition={quick} /></button>;
export const Group = ({ title, hint, children }) => <section className="group"><h3>{title}</h3>{hint && <p>{hint}</p>}{children}</section>;
export const FieldError = ({ children }) => <div className="field-err"><CircleAlert size={16} strokeWidth={2} />{children}</div>;
export function Field({ label, hideLabel, icon, trail, error, ...p }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id} className={hideLabel ? 'sr' : undefined}>{label}</label>
      <div className={cx('field-box', error && 'bad')}>{icon}<input id={id} {...p} />{trail}</div>
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}

// ---- date range. Dates are yyyymmdd numbers, so they compare directly
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const num = (y, m, d) => y * 10000 + m * 100 + d;
const parts = (n) => [Math.floor(n / 10000), Math.floor(n / 100) % 100, n % 100];
const LAST = num(2026, 11, 24); // "today" in the sample data
export const parseDate = (s) => { const [d, m, y] = s.split(' '); return num(+y, M.indexOf(m), +d); };
export function rangeText([a, b] = []) {
  if (!a) return '';
  const [y1, m1, d1] = parts(a), [y2, m2, d2] = parts(b || a);
  if (!b || a === b) return `${d1} ${M[m1]} ${y1}`;
  return `${d1}${m1 !== m2 || y1 !== y2 ? ` ${M[m1]}` : ''}${y1 !== y2 ? ` ${y1}` : ''} to ${d2} ${M[m2]} ${y2}`;
}
export function DateRange({ value = [], onChange }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState([2026, 11]);
  const [from, to] = value;
  const [y, m] = view;
  const lead = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
  const step = (k) => { const d = new Date(y, m + k, 1); setView([d.getFullYear(), d.getMonth()]); };
  const pick = (n) => onChange(!from || to ? [n] : n < from ? [n, from] : [from, n]);
  return (
    <div className="date">
      <div className={cx('field-box', open && 'focus')}>
        <button type="button" className={cx('date-open', from && 'set')} aria-expanded={open} onClick={() => setOpen(!open)}><Cal size={18} strokeWidth={1.75} /><span>{rangeText(value) || 'Any date'}</span>{!from && <ChevronDown size={18} />}</button>
        {from && <IconButton label="Clear dates" className="date-x" onClick={() => onChange([])}><X size={18} strokeWidth={1.75} /></IconButton>}
      </div>
      {open && (
        <motion.div className="calendar" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}>
          <div className="cal-head"><IconButton label="Previous month" onClick={() => step(-1)}><ChevronLeft size={20} /></IconButton><b>{FULL[m]} {y}</b><IconButton label="Next month" disabled={num(y, m, 31) >= LAST} onClick={() => step(1)}><ChevronRight size={20} /></IconButton></div>
          <div className="cal-grid">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <span key={d} className="cal-day">{d}</span>)}
            {Array.from({ length: lead }, (_, i) => <span key={`x${i}`} />)}
            {Array.from({ length: days }, (_, i) => {
              const n = num(y, m, i + 1), edge = n === from || n === to, mid = to && n > from && n < to;
              return <span key={n} className={cx('cal-cell', mid && 'mid', edge && to && from !== to && (n === from ? 'start' : 'end'))}><button type="button" disabled={n > LAST} className={edge ? 'on' : undefined} aria-label={`${i + 1} ${FULL[m]} ${y}`} onClick={() => pick(n)}>{i + 1}</button></span>;
            })}
          </div>
          <p>{!from ? 'Pick the first day' : !to ? 'Now pick the last day' : rangeText(value)}</p>
        </motion.div>
      )}
    </div>
  );
}
