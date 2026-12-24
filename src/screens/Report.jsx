import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Copy, Download, ExternalLink, ScanText, Share2, TriangleAlert } from 'lucide-react';
import { Bone, Button, CopyButton, Heading, Icon, IconButton, Loader, Net, Notice, Spec, Status, World } from '../ui/basics.jsx';
import { Dialog, Sheet } from '../ui/overlays.jsx';
import { Screen, Top } from '../ui/chrome.jsx';
import { Bubble, CodeBlock } from '../ui/cards.jsx';
import { useNav, useOverlay } from '../nav/navigation.jsx';
import { useStore } from '../store.jsx';
import { find } from '../data/records.js';
import { useLoad } from './Results.jsx';

const Section = ({ title, children }) => <section className="sect"><Heading>{title}</Heading>{children}</section>;

// summaries that exist in the design. Other records reuse their own text
const AI = {
  chat1: ['A seller offers 214,000 customer rows from a freight company, with a 500-row sample.', 'It holds names, work emails, phones and delivery addresses. No card numbers are mentioned. Buyers must use escrow and not resell.'],
  leak1: ['A seller lists 214,000 customer and staff rows from Harbor Lane Freight.', 'The columns are full name, work email, phone, delivery address and a hashed password. The copy is said to be from 28 November to 3 December.'],
  panos: ['Anyone who can reach the firewall can run commands on it, without an account.', 'Fixed versions exist for 10.2, 11.0 and 11.1. Collect logs before restarting.'],
};
function Summary({ id, text }) {
  const [lead, more] = AI[id] || [text];
  const loading = useLoad(id, 1600);
  const { copy } = useStore();
  return (
    <motion.section className="ai" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}>
      <div className="ai-in">
        <div className="line"><h2 className="grow">AI summary</h2>{!loading && <IconButton label="Copy the summary" onClick={() => copy([lead, more].filter(Boolean).join(' '))}><Copy size={18} strokeWidth={1.75} /></IconButton>}</div>
        {loading ? <><div className="line"><Loader />Reading the report…</div><Bone w="100%" h={16} /><Bone w="74%" h={16} /></>
          : <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}><p className="ai-lead">{lead}</p>{more && <p>{more}</p>}<small className="block">Written by AI. Check it against the report.</small></motion.div>}
      </div>
    </motion.section>
  );
}
function Export({ ov }) {
  const { say } = useStore();
  const Row = ({ k, icon, name, note }) => <button type="button" className="export-row" onClick={() => { ov.hide(); say(`${k} export isn’t connected in this preview`); }}><Icon name={icon} size={24} /><span className="grow"><b>{name}</b><small>{note}</small></span><ArrowRight size={22} strokeWidth={2} /></button>;
  return <Sheet ov={ov} title="Export report"><div className="export"><Row k="PDF" icon="pdf" name="PDF document" note="To read, print or send" /><Row k="JSON" icon="json" name="JSON data" note="For other security tools" /><Row k="CSV" icon="csv" name="CSV spreadsheet" note="Every field in one row" /></div></Sheet>;
}
function Metadata({ groups }) {
  const [tab, setTab] = useState(groups[0][0]);
  const vals = groups.find((g) => g[0] === tab)[1];
  return (
    <Section title="Metadata">
      <div className="mini-tabs pad">{groups.map(([l, v]) => <button key={l} type="button" aria-pressed={l === tab} onClick={() => setTab(l)}>{l}<small>{v.length}</small></button>)}</div>
      <div className="meta-vals">{vals.map((v) => <div key={v}><span className={/[@\d]/.test(v) ? 'mono clip grow' : 'clip grow strong'}>{v}</span><CopyButton value={v} /></div>)}</div>
    </Section>
  );
}
function Raw({ record }) {
  const [open, setOpen] = useState(false);
  const { copy } = useStore();
  const text = JSON.stringify(record, null, 2);
  return (
    <section className="sect raw"><button type="button" aria-expanded={open} onClick={() => setOpen(!open)}><span className="grow">Raw record</span><small>JSON</small><ChevronDown size={22} strokeWidth={2.2} /></button>
      <AnimatePresence initial={false}>{open && <motion.div className="raw-in" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.26 }}><pre className="mono">{text.split(/("m_\w+")/).map((x, i) => (/^"m_/.test(x) ? <b key={i}>{x}</b> : x))}</pre><IconButton label="Copy JSON" onClick={() => copy(text)}><Copy size={19} strokeWidth={1.75} /></IconButton></motion.div>}</AnimatePresence>
    </section>
  );
}

// turns any record into the same shape
function shape(kind, id, r) {
  if (kind === 'chat') return { title: r.channel, tags: r.tags, addr: r.url, text: r.summary || r.text,
    body: <Section title="Message"><div className="pad"><div className="line sender"><b className="grow">{r.sender}</b><small>{r.time}</small></div><Bubble r={r} full /></div></Section>,
    details: [['Views', r.views], ['Comments', r.comments], ['Likes', r.likes], ['Shares', r.shares], ['Sender', r.sender], ['Platform', 'Telegram'], ['Network', <Net kind="Clearnet" />], ['Date', r.date], ['Post link', r.url, { wide: true, link: true }]],
    meta: id === 'chat1' ? [['Email', ['d.okafor@harborlane.example', 'dispatch@harborlane.example', 'bookings@harborlane.example', 'it-admin@harborlane.example']], ['Domain', ['harborlane.example', 'mailbox.example']], ['File', ['harborlane_sample.csv', 'columns.txt']], ['Hash', ['77ab0c1e…e2f940aa']]] : [['Domain', ['harborlane.example']], ['Username', [r.sender]]],
    raw: { m_channel: r.channel, m_platform: 'telegram', m_message_date: r.date, m_views: r.views, ...(r.files ? { m_file_name: r.files.map((x) => x[0]) } : {}) } };
  if (kind === 'post') return { title: r.title || r.author, tags: [r.platform, ...(r.hash || [])], addr: r.url, text: r.text || `A paste with ${r.code.length} host names.`,
    body: <Section title="Post"><div className="pad">{r.text && <p className="long">{r.text}</p>}{r.code && <CodeBlock lines={r.code} />}</div></Section>,
    details: [['Views', r.views], ['Date', r.date], ['Author', r.author], ['Platform', r.platform], ['Network', <Net kind="Clearnet" />, { wide: true }]],
    meta: r.code ? [['Domain', r.code.map((x) => x.split(/\s+/)[0])], ['IP', r.code.map((x) => x.split(/\s+/)[1])]] : [['Username', [r.author]]],
    raw: { m_author: r.author, m_platform: r.platform.toLowerCase(), m_message_date: r.date, m_views: r.views } };
  if (kind === 'exploit') return { title: r.title, tags: r.tags, addr: r.addr, text: r.title, risk: true,
    body: <Section title="Description"><div className="pad prose">
      {id === 'panos' ? <><p className="long">Someone without an account can run commands on the firewall with full rights through the GlobalProtect feature.</p><h3>Affected versions</h3><div className="versions">{[['10.2', '10.2.9-h1'], ['11.0', '11.0.4-h1'], ['11.1', '11.1.2-h3']].map(([a, b]) => <div key={a}><b className="grow">PAN‑OS {a}</b><small>fixed in</small><span className="mono">{b}</span></div>)}</div><h3>What to do</h3><ol><li>Install the fixed version.</li><li>Collect logs before restarting.</li></ol><p className="long">To see the version, run <code>show system info</code></p></>
        : <><p className="long">{r.title}. Source: {r.source}.</p><h3>Target</h3><p className="long">{r.target}</p></>}</div></Section>,
    details: [['Published', r.date], ['Last checked', '24 Dec 2026'], ['Network', <Net kind="Clearnet" />, { wide: true }]],
    meta: [...(r.ids[0].startsWith('CVE') ? [['CVE', [r.ids[0]]]] : []), ['CWE', [r.ids[r.ids.length - 1]]], ['Product', r.target.split(', ')]],
    raw: { m_title: r.title, m_source: r.source, m_ids: r.ids, m_risk: r.risk || null, m_target: r.target } };
  if (kind === 'site') return { title: r.host, tags: [r.type], addr: r.url, warn: r.type,
    details: [['Team', r.team || 'Not named'], ['IOC type', r.type], ['IP', r.ip, { mono: true }], ['Saved on', r.date], ['Breach', r.breach, { wide: true }], ['Location', r.location, { wide: true }]],
    meta: [...(r.attacker ? [['Attacker', [r.attacker]]] : []), ['Web server', [r.server]], ['Domain', [r.host, 'harborlane.example'].filter((x, i, a) => a.indexOf(x) === i)]],
    raw: { m_url: r.url, m_ioc_type: r.type.toLowerCase(), m_ip: r.ip, m_web_server: r.server, m_date: r.date } };
  if (kind === 'actor') return { title: r.title, tags: [r.type, ...r.tags], addr: '', text: `${r.title}: ${r.rows.map(([k, v]) => `${k.toLowerCase()} ${v}`).join('; ')}.`,
    details: [...r.rows.map(([k, v, m]) => [k, v, { wide: true, mono: m }]), ...r.facts.map(([n, l]) => [l[0].toUpperCase() + l.slice(1), n]), ['Last checked', r.date, { wide: true }]],
    meta: r.rows.map(([k, v]) => [k, v.split(', ')]), raw: { m_name: r.title, m_type: r.type.toLowerCase(), m_tags: r.tags } };
  return { title: id === 'leak1' ? 'Harbor Lane Freight customer database' : r.title, tags: r.tags, addr: r.addr.replace(/^https?:\/\//, ''), dark: r.net !== 'Clearnet', text: r.text,
    body: <><Section title="Description"><div className="pad"><p className="long">{id === 'leak1' ? 'Shipping customers and staff of harborlane.example, 214,000 rows. The seller lists full name, work email, phone, delivery address and a hashed password for each, and says the copy was made between 28 November and 3 December.' : r.text}</p></div></Section>{id === 'leak1' && <Section title="Web reference"><div className="pad"><p className="long">Harbor Lane Freight runs road and sea freight between Rotterdam, Felixstowe and Lagos.</p></div></Section>}</>,
    details: [['Published', r.date], ['Last checked', '24 Dec 2026'], ['Network', <Net kind={r.net} />], ['Status', <Status kind={r.status} />]],
    code: id === 'leak1' && ['id;name;email;phone;city', '1;A. Lind;a.lind@…;+31 20…;Utrecht', '2;P. Eze;p.eze@…;+234 1…;Lagos'],
    meta: id === 'leak1' ? [['Company', ['Harbor Lane Freight']], ['Email', ['d.okafor@harborlane.example', 'dispatch@harborlane.example', 'bookings@harborlane.example', 'it-admin@harborlane.example', 'ap@harborlane.example', 'm.reyes@harborlane.example']], ['Country', ['Netherlands', 'United Kingdom', 'Nigeria']], ['Domain', ['harborlane.example', 'track.harborlane.example']]] : [['Domain', ['harborlane.example']], ['Tag', r.tags]],
    raw: { m_title: r.title, m_network: r.net.toLowerCase(), m_date: r.date, m_content_type: r.tags } };
}

export default function Report({ kind, id }) {
  const nav = useNav();
  const { say, copy } = useStore();
  const exp = useOverlay(), warn = useOverlay();
  const [ai, setAi] = useState(false);
  const loading = useLoad(id, 650);
  const r = find(kind, id);
  if (!r) return <Screen bar="#E7EEF8"><div className="map-head"><Top title="Report" back tone="on-map" small /><World fill={0} /></div><div className="up"><Notice title="The report didn’t open" actions={<Button onClick={nav.back}>Go back</Button>}>This address doesn’t match a report.</Notice></div></Screen>;
  if (loading) return <Screen><Top title="Report" back small /><div className="opening"><Bone w="90%" h={34} /><Bone w="62%" h={34} /><Bone w="100%" h={74} /><div className="line"><Loader /><b>Opening the report</b></div>{['100%', '96%', '100%', '62%'].map((w, i) => <Bone key={i} w={w} h={15} />)}</div></Screen>;

  const d = shape(kind, id, r);
  const off = () => say('Links are switched off in this preview');
  const acts = [
    ['Export', Download, exp.show],
    !d.warn && ['AI summary', ScanText, () => setAi((x) => !x)],
    d.addr && (d.dark ? ['Copy link', Copy, () => copy(d.addr)] : ['Open', ExternalLink, d.warn ? warn.show : off]),
    ['Share', Share2, () => (d.addr ? copy(d.addr) : off())],
  ].filter(Boolean);
  return (
    <Screen>
      <Top title="Report" back small />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
        <div className="rep-head">
          <h2>{d.title.split(/(?<=\.)(?=\w)/).map((x, i) => <span key={i}>{i > 0 && <wbr />}{x}</span>)}</h2><small>{d.tags.join(', ')}</small>
          {d.addr ? <span className="linkish clip">{d.addr}</span> : <span className="muted14">Address not available</span>}
          {d.risk && <div className="riskbox"><small>Risk</small><b>{r.risk || 'Not rated'}</b><div>{r.ids.map((v) => <span key={v}><b>{v}</b><small>{v.startsWith('CVE') ? 'CVE' : 'Weakness'}</small></span>)}<span><b>{r.poc ? 'Yes' : 'No'}</b><small>PoC</small></span></div></div>}
          {d.warn && <div className="warn"><TriangleAlert size={22} strokeWidth={2} />{d.warn === 'Databases' ? 'Reported as an open folder. Opening it may be unsafe.' : `Reported as ${d.warn.toLowerCase()}. Opening it may be unsafe.`}</div>}
          <div className="strip" style={{ gridTemplateColumns: `repeat(${acts.length}, minmax(0, 1fr))` }}>{acts.map(([l, I, go]) => <button key={l} type="button" onClick={go} aria-expanded={l === 'AI summary' ? ai : undefined}><I size={24} strokeWidth={1.75} />{l}</button>)}</div>
        </div>
        {ai && <Summary id={id} text={d.text} />}
        {d.body}
        <Section title="Details"><div className="pad"><Spec items={d.details} /></div></Section>
        {d.code && <Section title="Code snippet"><div className="pad"><CodeBlock lines={d.code} /></div></Section>}
        <Metadata groups={d.meta} />
        <Raw record={d.raw} />
      </motion.div>
      <Export ov={exp} />
      <Dialog ov={warn} title="Open this site?" action="Open site" danger onAction={() => { warn.hide(); off(); }}>It was reported as hacked or malicious. Opening it could harm your device or expose your IP address.</Dialog>
    </Screen>
  );
}
