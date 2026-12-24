// Card designs 2, 3 and 4. Design 1 (the plain list) is in cards.jsx.
// `about` turns any record into the same few parts, so each design is written once.
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Eye, Link as LinkIcon, MessageSquare, TriangleAlert } from 'lucide-react';
import { CopyButton, cx, IconButton, Mark, Net, Status } from './basics.jsx';
import { parseDate } from './fields.jsx';
import { Bubble, CodeBlock, Details, KV, PayCard, Secret, useOpen, useSecret } from './cards.jsx';
import { useStore } from '../store.jsx';

const newish = (r) => (parseDate(r.date) >= parseDate('17 Dec 2026') ? 'soft' : 'pale'); // from the last week
const Seen = ({ n }) => <span className="fact"><Eye size={16} strokeWidth={1.75} />{n}</span>;

// kicker: small line above the title. tone: colour in design 4. line: the one line of detail in design 3
const about = {
  report: (r) => ({ kicker: r.tags.slice(0, 2).join(', '), title: r.title, facts: <><Net kind={r.net} /><Status kind={r.status} /></>, line: `${r.net}, ${r.status.toLowerCase()}`, tone: { Active: 'dark', Idle: 'soft' }[r.status] || 'pale' }),
  site: (r) => ({ kicker: r.type, title: r.host, facts: <Net kind={r.net} />, line: `${r.type}, ${r.team || 'team not named'}`, tone: { Hacked: 'dark', Phishing: 'soft' }[r.type] || 'pale', alert: true }),
  post: (r) => ({ kicker: r.platform, title: r.title || r.author, facts: <Seen n={r.views} />, line: r.text || r.code[0], tone: newish(r) }),
  chat: (r) => ({ kicker: 'Telegram', title: r.channel, facts: <><Seen n={r.views} /><span className="fact"><MessageSquare size={15} strokeWidth={1.75} />{r.comments}</span></>, line: r.text, tone: newish(r) }),
  exploit: (r) => ({ kicker: r.risk || 'Not rated', title: r.title, facts: <><span className="fact">{r.ev} evidence</span><span className="fact">{r.poc ? 'Proof of concept' : 'No proof of concept'}</span></>, line: `${r.risk || 'Not rated'}, ${r.ids[0]}`, tone: { Critical: 'dark', High: 'soft' }[r.risk] || 'pale', risk: r.risk }),
  actor: (r) => ({ kicker: r.type, title: r.title, facts: r.facts.map(([n, l]) => <span key={l} className="fact">{n} {l}</span>), line: `${r.type}, ${r.rows[0][1]}`, tone: newish(r) }),
  login: (r) => ({ kicker: `${r.type}, ${r.conf}% confidence`, title: r.site, mono: true, facts: null, line: r.rows[0][1], tone: r.conf >= 95 ? 'dark' : r.conf >= 80 ? 'soft' : 'pale' }),
  threat: (r) => ({ kicker: r.source, title: r.title, facts: null, line: r.domain, tone: newish(r) }),
};
// what the colours mean in design 4
export const LEGEND = {
  report: 'Dark is active, blue is idle, pale is inactive.', site: 'Dark is hacked, blue is phishing, pale is the rest.', exploit: 'Darker means a higher risk.',
  login: 'Darker means we are more certain.', post: 'Blue is from the last week.', chat: 'Blue is from the last week.', actor: 'Blue is from the last week.', threat: 'Blue is from the last week.',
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

// 2: white boxes on grey. 4: solid colours, title first
export function Panel({ kind, id, r, colour }) {
  const a = about[kind](r);
  const open = useOpen(kind, id);
  const secret = useSecret(r);
  const title = <h3 className={cx(a.mono && 'mono')}>{a.mono ? <Mark>{a.title}</Mark> : a.title}</h3>;
  const top = <div className="pn-top"><span className={cx('grow', a.risk === 'Critical' && 'crit')}>{a.alert && <TriangleAlert size={15} strokeWidth={2} />}{a.kicker}</span><span>{r.date}</span></div>;
  return (
    <article className={cx('pn', colour ? `pn-c tone-${a.tone}` : 'pn-w')}>
      {hasReport(kind) ? <button type="button" className="card-main" onClick={open}>{colour ? <>{title}{top}</> : <>{top}{title}</>}</button> : <div className="card-main still">{colour ? <>{title}{top}</> : <>{top}{title}</>}</div>}
      <Middle kind={kind} r={r} secret={secret} />
      {(a.facts || hasReport(kind)) && <div className="pn-foot"><div className="facts">{a.facts}</div>{hasReport(kind) && <IconButton label="View report" className="go" onClick={open}><ArrowRight size={20} strokeWidth={2} /></IconButton>}</div>}
      {secret.dialog}
    </article>
  );
}

// 3: short rows. Records without a report open in place
export function Compact({ kind, id, r }) {
  const a = about[kind](r);
  const go = useOpen(kind, id);
  const [open, setOpen] = useState(false);
  const secret = useSecret(r);
  const [d, m] = r.date.split(' ');
  const inside = !hasReport(kind);
  return (
    <article className="cp">
      <button type="button" className="cp-row" aria-expanded={inside ? open : undefined} onClick={inside ? () => setOpen(!open) : go}>
        <div className="grow"><h3 className={cx(a.mono && 'mono')}>{a.mono ? <Mark>{a.title}</Mark> : a.title}</h3><small className={cx('clip', a.risk === 'Critical' && 'crit')}>{a.line}</small></div>
        <span className="cp-date">{d} {m}{kind === 'exploit' && ` ${r.date.slice(-4)}`}{kind === 'login' && <b>{r.conf}%</b>}</span>
        {inside && <ChevronDown size={18} strokeWidth={2} />}
      </button>
      {inside && <AnimatePresence initial={false}>{open && <motion.div className="cp-in" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.26, ease: [0.32, 0.72, 0, 1] }}><div><Middle kind={kind} r={r} secret={secret} /></div></motion.div>}</AnimatePresence>}
      {secret.dialog}
    </article>
  );
}

// the small switch at the bottom of every list
export function CardSwitch() {
  const { cards, chip, set } = useStore();
  if (!chip) return null;
  return (
    <div className="card-switch" role="group" aria-label="Card design"><span>Cards</span>
      {['1', '2', '3', '4'].map((n) => <button key={n} type="button" aria-label={`Card design ${n}`} aria-pressed={n === cards} onClick={() => set({ cards: n })}>{n === cards && <motion.i layoutId="card-switch" transition={{ type: 'spring', stiffness: 520, damping: 42 }} />}<b>{n}</b></button>)}
    </div>
  );
}
