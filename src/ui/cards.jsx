// The eight result cards.
import { memo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, ChevronDown, Copy, Eye, Link as LinkIcon, MessageSquare, TriangleAlert } from 'lucide-react';
import { Button, CopyButton, cx, Icon, IconButton, Mark, Net, Spec, Status } from './basics.jsx';
import { Dialog } from './overlays.jsx';
import { useNav, useOverlay } from '../nav/navigation.jsx';
import { find } from '../data/records.js';
import { useStore } from '../store.jsx';
import { Compact, LEGEND, Panel } from './cardDesigns.jsx';

export const useOpen = (kind, id) => { const nav = useNav(); return () => nav.push(`/report/${kind}/${id}`); };
const Go = ({ onClick }) => <IconButton label="View report" className="go" onClick={onClick}><ArrowRight size={22} strokeWidth={2} /></IconButton>;
const Foot = ({ children, onOpen }) => <div className="card-foot"><div className="facts">{children}</div><Go onClick={onOpen} /></div>;
const Day = ({ date }) => { const [d, m, y] = date.split(' '); return <div className="day"><b>{d}</b><span>{m}</span><small>{y}</small></div>; };

export function ReportCard({ id, r }) {
  const open = useOpen('report', id);
  return (
    <article className="card dated"><Day date={r.date} />
      <div>
        <button type="button" className="card-main" onClick={open}><h3>{r.title}</h3><small>{r.tags.join(', ')}</small><p className="clamp3">{r.text}</p></button>
        {r.addr ? <div className="addr"><span className="linkish clip">{r.addr}</span><CopyButton value={r.addr} label="Copy link" /></div> : <p className="muted14">Address not available</p>}
        <Foot onOpen={open}><Net kind={r.net} /><Status kind={r.status} /></Foot>
      </div>
    </article>
  );
}
export function SiteCard({ id, r }) {
  const open = useOpen('site', id);
  const v = (x) => x || <em>Not named</em>;
  return (
    <article className="card">
      <button type="button" className="card-main" onClick={open}><div className="line"><h3 className="grow">{r.type}</h3><small>{r.date}</small></div><div className="warn-url"><TriangleAlert size={16} strokeWidth={2} /><span className="mono clip">{r.url}</span></div></button>
      <Spec items={[['Team', v(r.team)], ['Attacker', v(r.attacker)], ['IP', r.ip], ['Web server', r.server]]} />
      <Foot onOpen={open}><Net kind={r.net} /></Foot>
    </article>
  );
}
export const CodeBlock = ({ lines }) => <div className="code">{lines.map((l, i) => <div key={i}><i>{i + 1}</i><span>{l}</span></div>)}</div>;
const Who = ({ name, url, platform }) => <div className="who"><div className="grow"><h3>{name}</h3><small className="clip">{url}</small></div><small>{platform}</small></div>;
export function PostCard({ id, r }) {
  const open = useOpen('post', id);
  return (
    <article className="card">
      <Who name={r.author} url={r.url} platform={r.platform} />
      <button type="button" className="card-main" onClick={open}>{r.title && <h3>{r.title}</h3>}{r.text && <p className="say">{r.text}</p>}</button>
      {r.code && <CodeBlock lines={r.code} />}
      {r.links?.map((l) => <div key={l} className="linkline"><LinkIcon size={16} strokeWidth={1.75} /><span className="linkish clip">{l}</span></div>)}
      {r.hash && <small className="muted14">{r.hash.map((h) => `#${h}`).join('  ')}</small>}
      <Foot onOpen={open}><span className="fact">{r.date}</span><span className="fact"><Eye size={17} strokeWidth={1.75} />{r.views}</span></Foot>
    </article>
  );
}
export const Bubble = ({ r, full }) => (
  <div className="bubble">
    {(full && r.full ? r.full : [r.text]).map((x) => <p key={x}>{x}</p>)}
    {r.files?.map(([f, z]) => <div key={f} className="file"><Icon name="file" size={19} /><span className="mono clip grow">{f}</span><small>{z}</small></div>)}
    {r.links?.map((l) => <div key={l} className="linkline"><LinkIcon size={16} strokeWidth={1.75} /><b className="clip">{l}</b></div>)}
  </div>
);
export function ChatCard({ id, r }) {
  const open = useOpen('chat', id);
  return (
    <article className="card">
      <Who name={r.channel} url={r.url} platform="Telegram" />
      <button type="button" className="card-main" onClick={open}>{r.summary && <><small>AI summary</small><p className="sum">{r.summary}</p></>}<Bubble r={r} /></button>
      <Foot onOpen={open}><span className="fact">{r.date}</span><span className="fact"><Eye size={17} strokeWidth={1.75} />{r.views}</span><span className="fact"><MessageSquare size={16} strokeWidth={1.75} />{r.comments}</span></Foot>
    </article>
  );
}
// the card gets darker as the risk goes up
export function ExploitCard({ id, r }) {
  const open = useOpen('exploit', id);
  const { copy } = useStore();
  return (
    <article className={cx('exploit', `risk-${(r.risk || 'none').toLowerCase()}`)}>
      <div className="line"><b className="grow">{r.risk || 'Not rated'}</b><small>{r.date}</small><IconButton label="Copy source link" onClick={() => copy(r.addr)}><Copy size={18} strokeWidth={1.75} /></IconButton></div>
      <button type="button" className="card-main" onClick={open}><h3>{r.title}</h3><small>{r.source}</small><small className="ex-k">Target</small><b className="ex-v">{r.target}</b></button>
      <div className="ex-foot"><div className="grow"><div className="ids">{r.ids.map((v) => <button key={v} type="button" aria-label={`Copy ${v}`} onClick={() => copy(v)}>{v}</button>)}</div><small>{r.ev} evidence, {r.poc ? 'has a proof of concept' : 'no proof of concept'}</small></div><IconButton label="View report" onClick={open}><ArrowRight size={22} strokeWidth={2} /></IconButton></div>
    </article>
  );
}
export const KV = ({ k, children, mono }) => <div className="kv"><span>{k}</span><div className={cx('clip', mono ? 'mono' : 'strong')}>{children}</div></div>;
export function ActorCard({ id, r }) {
  const open = useOpen('actor', id);
  return (
    <article className="card">
      <button type="button" className="card-main" onClick={open}><div className="line top-line"><div className="grow"><h3 className="big">{r.title}</h3><small>{r.type}, {r.source}</small></div><small>{r.date}</small></div></button>
      <div>{r.rows.map(([k, v, m]) => <KV key={k} k={k} mono={m}>{v}</KV>)}</div>
      <small className="muted14">{r.tags.join(', ')}</small>
      <div className="card-foot actor-foot">{r.facts.map(([n, l]) => <div key={l}><b>{n}</b><small>{l}</small></div>)}<span className="grow" /><Go onClick={open} /></div>
    </article>
  );
}

// a hidden password. Showing it asks first
export function Secret({ value, shown, ask }) {
  return shown ? <b className="mono">{value}</b> : <span className="secret">••••••••<button type="button" onClick={ask}>Show</button></span>;
}
export function Details({ r, shown, ask }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(r.groups[0][0]);
  const { say } = useStore();
  const size = (g) => g[3] || g[1].length;
  const total = r.total || r.groups.reduce((a, g) => a + size(g), 0);
  const g = r.groups.find((x) => x[0] === tab);
  return (
    <div className="details">
      <button type="button" className="details-open" aria-expanded={open} onClick={() => setOpen(!open)}>Record details<span className="grow">{total} values</span><ChevronDown size={19} strokeWidth={2} /></button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div className="details-in" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}>
            <div className="mini-tabs">{r.groups.map((x) => <button key={x[0]} type="button" aria-pressed={x[0] === tab} onClick={() => setTab(x[0])}>{x[0]}<small>{size(x)}</small></button>)}</div>
            <div className="values">{g[1].map((v) => <div key={v}><div className="grow clip mono">{g[2] === 'secret' ? <Secret value={v} shown={shown} ask={ask} /> : <Mark>{v}</Mark>}</div>{v.includes('harborlane.example') && <Check size={17} strokeWidth={2.4} />}</div>)}</div>
            {size(g) > g[1].length && <Button kind="secondary" className="btn-46" onClick={() => say('The preview holds only these samples')}>Show all {size(g)}</Button>}
            {r.raw && shown && <div className="raw-line"><b>Raw line</b><p className="mono">{r.raw}</p></div>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
// a record's passwords stay hidden until the person confirms
export function useSecret(r) {
  const [shown, setShown] = useState(false);
  const ov = useOverlay();
  const many = !r.pw;
  return { shown, ask: ov.show, dialog: <Dialog ov={ov} title={many ? 'Show these passwords?' : 'Show this password?'} action={many ? 'Show them' : 'Show it'} onAction={() => { setShown(true); ov.hide(); }}>{many ? 'They stay' : 'It stays'} on screen until you leave the results.</Dialog> };
}
export const PayCard = ({ card }) => <div className="paycard"><div className="mono">{card[0]}</div><div className="line"><div><small>Holder</small><span className="mono">{card[1]}</span></div><div><small>Expires</small><span className="mono">{card[2]}</span></div></div></div>;
export function LoginCard({ r }) {
  const { shown, ask, dialog } = useSecret(r);
  const kind = { Login: 'key', Card: 'card', Session: 'cookie' }[r.type];
  return (
    <article className="card">
      <div className="line login-top"><div className="grow"><div className="login-k"><Icon name={kind} size={16} /><b>{r.type}</b>{r.date}</div><div className="site mono clip"><Mark>{r.site}</Mark></div>{r.more && <small>and {r.more} more sites</small>}</div><div className="conf"><b>{r.conf}</b><small>Confidence</small></div></div>
      {r.card && <PayCard card={r.card} />}
      <div>
        {r.rows.map(([k, v, m]) => <KV key={k} k={k} mono={m}><Mark>{v}</Mark></KV>)}
        {r.pw && <KV k="Password"><Secret value={r.pw} shown={shown} ask={ask} /></KV>}
        <KV k="Found in">{r.from}</KV>
      </div>
      <Details r={r} shown={shown} ask={ask} />
      {dialog}
    </article>
  );
}
export function ThreatCard({ r }) {
  const { shown, ask, dialog } = useSecret(r);
  return (
    <article className="card">
      <div className="dated"><Day date={r.date} /><div className="stack6"><div className="line top-line"><h3 className="grow">{r.title}</h3><CopyButton value={r.domain} label="Copy domain" /></div><small className="muted14">{r.source}</small><div className="mono clip"><Mark>{r.domain}</Mark></div><p>{r.text}</p></div></div>
      <Details r={r} shown={shown} ask={ask} />
      {dialog}
    </article>
  );
}
const KINDS = { report: ReportCard, site: SiteCard, post: PostCard, chat: ChatCard, exploit: ExploitCard, actor: ActorCard, login: LoginCard, threat: ThreatCard };
export const Card = memo(function Card({ kind, id, design }) {
  const r = find(kind, id);
  if (design === '3') return <Compact kind={kind} id={id} r={r} />;
  if (design === '2' || design === '4') return <Panel kind={kind} id={id} r={r} colour={design === '4'} />;
  const K = KINDS[kind];
  return <K id={id} r={r} />;
});
export function Cards({ items, legend }) {
  const { cards } = useStore();
  return (
    <motion.div key={cards} className={`cards cards-${cards}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
      {legend && cards === '4' && items[0] && <p className="legend">{LEGEND[items[0][0]]}</p>}
      {items.map(([kind, id]) => <Card key={id} kind={kind} id={id} design={cards} />)}
    </motion.div>
  );
}
