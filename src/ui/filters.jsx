// One filter sheet for every screen. `conf` says which groups it shows.
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Copy, Plus, Search, Trash2 } from 'lucide-react';
import { Button, cx, IconButton } from './basics.jsx';
import { Checkbox, DateRange, Field, FieldError, Group, parseDate, Radios, rangeText, Segmented, Toggle } from './fields.jsx';
import { Sheet } from './overlays.jsx';
import { useStore } from '../store.jsx';

const FIELDS = { Domain: ['m_domain', 'example.com'], Email: ['m_email', 'name@example.com'], 'IP address': ['m_ip', '192.168.0.1'], Username: ['m_username', 'username'], Phone: ['m_phone', '+31 20 555 0100'], Employer: ['m_employer', 'Company name'] };
export const EMPTY = { by: 'Any term', net: 'All', range: [], pick: 'All', safe: true, severity: 'Any', risk: 'Any', remote: 'Any', platform: 'Any', cve: '', cwe: '', product: '', tag: '', family: '', country: '', min: '', max: '', letters: false, numbers: false, special: false, rows: [{ field: 'Domain', value: '', join: 'And' }] };

const badRow = (r) => {
  const v = r.value.trim();
  if (!v) return '';
  if (r.field === 'IP address' && !/^((25[0-5]|2[0-4]\d|1?\d?\d)(\.|$)){4}$/.test(v)) return 'Enter a valid IP address, like 192.168.0.1';
  if (r.field === 'Email' && !/^\S+@\S+\.\S+$/.test(v)) return 'Enter a full email address';
  if (r.field === 'Domain' && !/^[\w-]+(\.[\w-]+)+$/.test(v)) return 'Enter a domain, like example.com';
  return '';
};
export const queryOf = (rows) => rows.filter((r) => r.value.trim()).map((r, i) => `${i ? (r.join === 'Or' ? ' || ' : ' && ') : ''}${FIELDS[r.field][0]}:${r.value.trim()}`).join('');

// what is set, as chips: [label, how to clear it]
export function chipsOf(f, conf, change) {
  const out = [];
  const add = (key, label) => out.push([label, () => change({ ...f, [key]: EMPTY[key] })]);
  if (conf.by && f.by !== 'Any term') add('by', f.by);
  if (conf.net && f.net !== 'All') add('net', f.net);
  if (f.range.length) add('range', rangeText(f.range));
  if (conf.pick && f.pick !== 'All') add('pick', f.pick);
  if (conf.safe && !f.safe) add('safe', 'Safe search off');
  if (conf.exploit) {
    for (const k of ['severity', 'risk', 'remote', 'platform']) if (f[k] !== 'Any') add(k, f[k]);
    for (const k of ['cve', 'cwe', 'product', 'tag']) if (f[k]) add(k, f[k]);
  }
  if (conf.actor) for (const k of ['family', 'country']) if (f[k]) add(k, f[k]);
  if (conf.match) f.rows.forEach((r, i) => r.value.trim() && out.push([`${r.field}: ${r.value.trim()}`, () => { const rows = f.rows.filter((_, j) => j !== i); change({ ...f, rows: rows.length ? rows : EMPTY.rows }); }]));
  if (conf.password) {
    if (f.min) add('min', `At least ${f.min} characters`);
    if (f.max) add('max', `At most ${f.max} characters`);
    for (const k of ['letters', 'numbers', 'special']) if (f[k]) add(k, `Has ${k === 'special' ? 'special characters' : k}`);
  }
  return out;
}

const has = (v, q) => String(v).toLowerCase().includes(q.trim().toLowerCase());
export function matches(kind, r, f, conf) {
  if (conf.net && f.net !== 'All' && r.net !== f.net) return false;
  if (f.range.length) { const d = parseDate(r.date); if (d < f.range[0] || d > (f.range[1] || f.range[0])) return false; }
  if (conf.pick && f.pick !== 'All' && ![...(r.tags || []), r.type].filter(Boolean).some((x) => x.toLowerCase().replace(/s$/, '') === f.pick.toLowerCase().replace(/s$/, ''))) return false;
  if (conf.exploit) {
    if (f.severity !== 'Any' && r.risk !== f.severity) return false;
    if (f.risk !== 'Any' && r.risk !== f.risk) return false;
    if (f.remote !== 'Any' && r.remote !== f.remote) return false;
    if (f.platform !== 'Any' && r.platform !== f.platform) return false;
    if (f.cve && !r.ids.some((x) => x.startsWith('CVE') && has(x, f.cve))) return false;
    if (f.cwe && !r.ids.some((x) => x.startsWith('CWE') && has(x, f.cwe))) return false;
    if (f.product && !has(`${r.title} ${r.target}`, f.product)) return false;
    if (f.tag && !has(r.tags, f.tag)) return false;
  }
  if (conf.actor && (f.family || f.country)) { const all = JSON.stringify(r.rows); if (!has(all, f.family) || !has(all, f.country)) return false; }
  if (conf.match) {
    const rows = f.rows.filter((x) => x.value.trim());
    const all = JSON.stringify(r);
    if (rows.length && !rows.reduce((ok, x, i) => (i === 0 ? has(all, x.value) : x.join === 'Or' ? ok || has(all, x.value) : ok && has(all, x.value)), true)) return false;
  }
  if (conf.password && (f.min || f.max || f.letters || f.numbers || f.special)) {
    const p = r.pw;
    if (!p || (f.min && p.length < +f.min) || (f.max && p.length > +f.max) || (f.letters && !/[a-z]/i.test(p)) || (f.numbers && !/\d/.test(p)) || (f.special && !/[^a-z0-9]/i.test(p))) return false;
  }
  return true;
}

function MatchFields({ rows, onChange }) {
  const { copy } = useStore();
  const edit = (i, patch) => onChange(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const q = queryOf(rows);
  return (
    <>
      <Group title="Match fields">
        <div>
          {rows.map((r, i) => {
            const bad = badRow(r);
            return (
              <div key={i}>
                {i > 0 && <div className="joiner"><Segmented small options={['And', 'Or']} value={r.join} onChange={(join) => edit(i, { join })} /></div>}
                <div className="qrow">
                  <div className={cx('qbox', bad && 'bad')}>
                    <label><select aria-label="Field" value={r.field} onChange={(e) => edit(i, { field: e.target.value })}>{Object.keys(FIELDS).map((k) => <option key={k}>{k}</option>)}</select><ChevronDown size={17} strokeWidth={2.2} /></label>
                    <input aria-label={`${r.field} value`} value={r.value} placeholder={FIELDS[r.field][1]} autoCapitalize="off" autoCorrect="off" spellCheck="false" onChange={(e) => edit(i, { value: e.target.value })} />
                  </div>
                  {rows.length > 1 && <IconButton label={`Remove ${r.field}`} onClick={() => onChange(rows.filter((_, j) => j !== i))}><Trash2 size={20} strokeWidth={1.75} /></IconButton>}
                </div>
                {bad && <FieldError>{bad}</FieldError>}
              </div>
            );
          })}
          <button type="button" className="add-field" onClick={() => onChange([...rows, { field: 'Email', value: '', join: 'And' }])}><Plus size={19} strokeWidth={2} />Add field</button>
        </div>
      </Group>
      {q && rows.length > 1 && <div className="query"><div className="line"><b className="grow">Searches for</b><button type="button" onClick={() => copy(q)}><Copy size={16} strokeWidth={2} />Copy</button></div><p className="mono">{q.split(/(m_\w+)/).map((x, i) => (/^m_/.test(x) ? <b key={i}>{x}</b> : x))}</p></div>}
    </>
  );
}

function Drop({ label, value, children }) {
  const [open, setOpen] = useState(false);
  const set = value && value !== 'Any';
  return (
    <div className="drop">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}><span className="grow">{label}</span><em className={set ? 'set' : undefined}>{set ? value : 'Any'}</em><ChevronDown size={18} strokeWidth={1.75} /></button>
      <AnimatePresence initial={false}>{open && <motion.div className="drop-in" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }}><div>{children}</div></motion.div>}</AnimatePresence>
    </div>
  );
}

export function FilterSheet({ ov, over, conf, value, onApply }) {
  const [f, setF] = useState(value);
  useEffect(() => { if (ov.open) setF(value); /* start from what is applied */ }, [ov.open]); // eslint-disable-line react-hooks/exhaustive-deps
  const set = (key) => (v) => setF((x) => ({ ...x, [key]: v }));
  const type = (key) => (e) => set(key)(e.target.value);
  const problem = conf.match && f.rows.some(badRow);
  const lookup = <Search size={20} strokeWidth={1.75} />;
  return (
    <Sheet ov={ov} over={over} title="Filters" footer={<>
      {problem && <FieldError>Check the highlighted field</FieldError>}
      <div className="pair"><Button kind="secondary" disabled={!chipsOf(f, conf, () => {}).length} onClick={() => setF(EMPTY)}>Clear all</Button><Button disabled={!!problem} onClick={() => { onApply(f); ov.hide(); }}>Show results</Button></div>
    </>}>
      {conf.match && <MatchFields rows={f.rows} onChange={set('rows')} />}
      {conf.by && <Group title="Search by"><Segmented options={['Any term', 'Every term', 'Full query', 'Semantic'].slice(0, conf.by)} value={f.by} onChange={set('by')} /></Group>}
      {conf.net && <Group title="Network type"><Segmented options={['All', 'Onion', 'I2P', 'Clearnet']} value={f.net} onChange={set('net')} /></Group>}
      {conf.date && <Group title={conf.match ? 'Date range' : 'Creation date range'}><DateRange value={f.range} onChange={set('range')} /></Group>}
      {conf.pick && <Group title={conf.pick[0]}><Radios options={conf.pick[1]} value={f.pick} onChange={set('pick')} /></Group>}
      {conf.safe && <div className="line"><div className="grow"><b>Safe search</b><small className="block">Hides adult content</small></div><Toggle label="Safe search" value={f.safe} onChange={set('safe')} /></div>}
      {conf.exploit && (
        <div className="drops">
          <Drop label="Severity" value={f.severity}><Radios cols={3} options={['Any', 'Critical', 'High', 'Medium', 'Low']} value={f.severity} onChange={set('severity')} /></Drop>
          <Drop label="Risk" value={f.risk}><Radios cols={3} options={['Any', 'Critical', 'High', 'Medium', 'Low', 'Info']} value={f.risk} onChange={set('risk')} /></Drop>
          <Drop label="Remote type" value={f.remote}><Radios cols={3} options={['Any', 'Remote', 'Local']} value={f.remote} onChange={set('remote')} /></Drop>
          <Drop label="Platform" value={f.platform}><Radios cols={3} options={['Any', 'Windows', 'Linux', 'Hardware', 'Web']} value={f.platform} onChange={set('platform')} /></Drop>
          {[['CVE', 'cve', 'CVE-2024-3400'], ['CWE', 'cwe', 'CWE-79'], ['Product', 'product', 'OpenSSH'], ['Tag', 'tag', 'Remote']].map(([l, k, ph]) => <Drop key={k} label={l} value={f[k]}><Field label={l} hideLabel icon={lookup} placeholder={ph} value={f[k]} onChange={type(k)} /></Drop>)}
        </div>
      )}
      {conf.actor && <><Field label="Family" icon={lookup} placeholder="Any family" value={f.family} onChange={type('family')} /><Field label="Country" icon={lookup} placeholder="Any country" value={f.country} onChange={type('country')} /></>}
      {conf.password && (
        <Group title="Password" hint="Only records whose password fits these rules">
          <div className="pair even"><Field label="Min length" inputMode="numeric" placeholder="Any" value={f.min} onChange={(e) => set('min')(e.target.value.replace(/\D/g, ''))} /><Field label="Max length" inputMode="numeric" placeholder="Any" value={f.max} onChange={(e) => set('max')(e.target.value.replace(/\D/g, ''))} /></div>
          <div className="checks"><Checkbox label="Letters" value={f.letters} onChange={set('letters')} /><Checkbox label="Numbers" value={f.numbers} onChange={set('numbers')} /><Checkbox label="Special" value={f.special} onChange={set('special')} /></div>
        </Group>
      )}
    </Sheet>
  );
}
