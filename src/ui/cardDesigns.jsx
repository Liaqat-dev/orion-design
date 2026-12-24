// Card designs 2, 3 and 4. Design 1 (the plain list) is in cards.jsx.
// `about` turns any record into the same few parts, so each design is written once.
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Eye, Link as LinkIcon, MessageSquare, Palette, TriangleAlert } from 'lucide-react';
import { CopyButton, cx, IconButton, Mark, Net, Status } from './basics.jsx';
import { parseDate } from './fields.jsx';
import { Bubble, CodeBlock, Details, KV, PayCard, Secret, useOpen, useSecret } from './cards.jsx';
import { find } from '../data/records.js';
import { useStore } from '../store.jsx';

const Seen = ({ n }) => <span className="fact"><Eye size={16} strokeWidth={1.75} />{n}</span>;
const values = (r) => r.total || r.groups.reduce((a, g) => a + (g[3] || g[1].length), 0);
const day = (r) => r.date.split(' ').slice(0, 2).join(' ');

// kicker: small line above the title. line: one line of detail (timeline). dot: its mark on the timeline.
// stub: three facts for the bottom of a ticket, as [value, label, style]
const about = {
  report: (r) => ({ kicker: r.tags.slice(0, 2).join(', '), title: r.title, facts: <><Net kind={r.net} /><Status kind={r.status} /></>, line: `${r.net}, ${r.status.toLowerCase()}`, dot: r.status.toLowerCase(),
    stub: [[r.net, 'Network'], [r.status, 'Status'], [day(r), 'Found']] }),
  site: (r) => ({ kicker: r.type, title: r.host, facts: <Net kind={r.net} />, line: r.team ? `Team ${r.team}, attacker ${r.attacker}` : 'Team not named', dot: r.type === 'Hacked' ? 'alert' : 'idle', alert: true,
    stub: [[r.team || 'Not named', 'Team'], [r.ip, 'IP', 'mono'], [day(r), 'Saved']] }),
  post: (r) => ({ kicker: r.platform, title: r.title || r.author, facts: <Seen n={r.views} />, line: r.text || r.code[0], dot: 'active',
    stub: [[r.platform, 'Platform'], [r.views, 'Views'], [day(r), 'Posted']] }),
  chat: (r) => ({ kicker: 'Telegram', title: r.channel, facts: <><Seen n={r.views} /><span className="fact"><MessageSquare size={15} strokeWidth={1.75} />{r.comments}</span></>, line: r.text, dot: 'active',
    stub: [[r.views, 'Views'], [r.comments, 'Comments'], [day(r), 'Posted']] }),
  exploit: (r) => ({ kicker: r.risk || 'Not rated', title: r.title, facts: <><span className="fact">{r.ev} evidence</span><span className="fact">{r.poc ? 'Proof of concept' : 'No proof of concept'}</span></>, line: `${r.ids[0]}, ${r.target}`, dot: { Critical: 'alert', High: 'strong' }[r.risk] || 'inactive', risk: r.risk,
    stub: [[r.risk || 'Not rated', 'Risk', r.risk === 'Critical' ? 'crit' : ''], [r.ids[0], r.ids[0].startsWith('CVE') ? 'CVE' : 'Weakness', 'mono'], [r.poc ? 'Yes' : 'No', 'PoC']] }),
  actor: (r) => ({ kicker: r.type, title: r.title, facts: r.facts.map(([n, l]) => <span key={l} className="fact">{n} {l}</span>), line: `${r.rows[0][0]}: ${r.rows[0][1]}`, dot: 'active',
    stub: [...r.facts.map(([n, l]) => [n, l[0].toUpperCase() + l.slice(1)]), [day(r), 'Updated']] }),
  login: (r) => ({ kicker: `${r.type}, ${r.conf}% confidence`, title: r.site, mono: true, facts: null, line: r.rows[0][1], dot: 'active',
    stub: [[r.type, 'Type'], [`${r.conf}%`, 'Confidence'], [day(r), 'Found']] }),
  threat: (r) => ({ kicker: r.source, title: r.title, facts: null, line: r.domain, dot: 'active',
    stub: [[r.source, 'Source'], [String(values(r)), 'Values'], [day(r), 'Found']] }),
};

function Middle({ kind, r, secret }) {
  if (kind === 'report') return <><p className="clamp3">{r.text}</p>{r.addr && <div className="addr"><span className="linkish clip">{r.addr}</span><CopyButton value={r.addr} label="Copy link" /></div>}</>;
  if (kind === 'site') return <div><KV k="Address" mono>{r.url}</KV><KV k="Team">{r.team || 'Not named'}</KV><KV k="Attacker">{r.attacker || 'Not named'}</KV><KV k="IP" mono>{r.ip}</KV><KV k="Web server">{r.server}</KV></div>;
  if (kind === 'post') return <>{r.text && <p className="say clamp5">{r.text}</p>}{r.code && <CodeBlock lines={r.code} />}{r.links?.map((l) => <div key={l} className="linkline"><LinkIcon size={16} strokeWidth={1.75} /><span className="linkish clip">{l}</span></div>)}</>;
  if (kind === 'chat') return <>{r.summary && <p className="say clamp5">{r.summary}</p>}<Bubble r={r} /></>;
  if (kind === 'exploit') return <div><KV k="Target">{r.target}</KV><KV k={r.ids[0].startsWith('CVE') ? 'CVE' : 'Weakness'} mono>{r.ids[0]}</KV>{r.ids[1] && <KV k="Weakness" mono>{r.ids[1]}</KV>}<KV k="Source">{r.source}</KV></div>;
  if (kind === 'actor') return <div>{r.rows.map(([k, v, m]) => <KV key={k} k={k} mono={m}>{v}</KV>)}</div>;
  if (kind === 'login') return <>{r.card && <PayCard card={r.card} />}<div>{r.rows.map(([k, v, m]) => <KV key={k} k={k} mono={m}><Mark>{v}</Mark></KV>)}{r.pw && <KV k="Password"><Secret value={r.pw} shown={secret.shown} ask={secret.ask} /></KV>}<KV k="Found in">{r.from}</KV></div><Details r={r} {...secret} /></>;
  return <><p>{r.text}</p><Details r={r} {...secret} /></>;
}
const hasReport = (kind) => kind !== 'login' && kind !== 'threat';

const Title = ({ a }) => <h3 className={cx(a.mono && 'mono')}>{a.mono ? <Mark>{a.title}</Mark> : a.title}</h3>;

// 2: white boxes on a grey page
export function Box({ kind, id, r }) {
  const a = about[kind](r);
  const open = useOpen(kind, id);
  const secret = useSecret(r);
  const head = <><div className="pn-top"><span className={cx('grow', a.risk === 'Critical' && 'crit')}>{a.alert && <TriangleAlert size={15} strokeWidth={2} />}{a.kicker}</span><span>{r.date}</span></div><Title a={a} /></>;
  return (
    <article className="pn">
      {hasReport(kind) ? <button type="button" className="card-main" onClick={open}>{head}</button> : <div className="card-main still">{head}</div>}
      <Middle kind={kind} r={r} secret={secret} />
      {hasReport(kind) && <div className="pn-foot"><div className="facts">{a.facts}</div><IconButton label="View report" className="go" onClick={open}><ArrowRight size={20} strokeWidth={2} /></IconButton></div>}
      {secret.dialog}
    </article>
  );
}

// 3: a timeline. Records of one day hang on the same line. Logins and threats open in place
function Moment({ kind, id, r }) {
  const a = about[kind](r);
  const go = useOpen(kind, id);
  const [open, setOpen] = useState(false);
  const secret = useSecret(r);
  const inside = !hasReport(kind);
  return (
    <article className="tl-item">
      <span className={cx('tl-dot', `is-${a.dot}`)} />
      <button type="button" className="tl-main" aria-expanded={inside ? open : undefined} onClick={inside ? () => setOpen(!open) : go}>
        <div className="grow"><small className={cx(a.risk === 'Critical' && 'crit')}>{a.kicker}</small><Title a={a} /><p>{a.line}</p></div>
        {inside && <ChevronDown size={18} strokeWidth={2} />}
      </button>
      {inside && <AnimatePresence initial={false}>{open && <motion.div className="tl-in" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.26, ease: [0.32, 0.72, 0, 1] }}><div><Middle kind={kind} r={r} secret={secret} /></div></motion.div>}</AnimatePresence>}
      {secret.dialog}
    </article>
  );
}
const MONTHS = { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June', Jul: 'July', Aug: 'August', Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December' };
export function Timeline({ items }) {
  const days = [];
  for (const [kind, id] of byDate(items)) {
    const r = find(kind, id);
    if (days.at(-1)?.date !== r.date) days.push({ date: r.date, list: [] });
    days.at(-1).list.push([kind, id, r]);
  }
  return days.map(({ date, list }) => {
    const [d, m, y] = date.split(' ');
    return <section key={date} className="tl-day"><h4>{d} {MONTHS[m]}<span>{y}</span></h4>{list.map(([kind, id, r]) => <Moment key={id} kind={kind} id={id} r={r} />)}</section>;
  });
}
export const byDate = (items) => [...items].sort((a, b) => parseDate(find(...b).date) - parseDate(find(...a).date));

// 4: tickets. The story on top, three facts on the stub under the tear line
export function Ticket({ kind, id, r }) {
  const a = about[kind](r);
  const open = useOpen(kind, id);
  const secret = useSecret(r);
  const can = hasReport(kind);
  const head = <><Title a={a} />{can && <ArrowRight size={20} strokeWidth={2} />}</>;
  return (
    <article className="tk">
      <div className="tk-a">
        {can ? <button type="button" className="tk-head" onClick={open}>{head}</button> : <div className="tk-head">{head}</div>}
        {kind === 'report' && <p className="clamp3">{r.text}</p>}
        {kind === 'site' && <div className="warn-url"><TriangleAlert size={15} strokeWidth={2} /><span>{r.type}</span><span className="mono clip">{r.url}</span></div>}
        {kind === 'exploit' && <p>{r.target}</p>}
        {kind === 'actor' && <p>{r.rows.map(([k, v]) => `${k}: ${v}`).join('. ')}.</p>}
        {kind === 'chat' && <><p className="clamp3">{r.summary || r.text}</p>{r.files && <small>{r.files.length} files attached</small>}</>}
        {(kind === 'post' || kind === 'login' || kind === 'threat') && <Middle kind={kind} r={r} secret={secret} />}
      </div>
      <div className="tk-cut" aria-hidden="true" />
      <div className="tk-b">{a.stub.map(([v, l, s]) => <div key={l}><b className={s || undefined}>{v}</b><small>{l}</small></div>)}</div>
      {secret.dialog}
    </article>
  );
}

// the small switch at the bottom of every list
export function CardSwitch() {
  const { cards, buttons, set } = useStore();
  if (!buttons) return null;
  return (
    <div className="card-switch" role="group" aria-label="Card design"><Palette size={17} strokeWidth={2} /><span>Card design</span>
      {['1', '2', '3', '4'].map((n) => <button key={n} type="button" aria-label={`Card design ${n}`} aria-pressed={n === cards} onClick={() => set({ cards: n })}>{n === cards && <motion.i layoutId="card-switch" transition={{ type: 'spring', stiffness: 520, damping: 42 }} />}<b>{n}</b></button>)}
    </div>
  );
}
