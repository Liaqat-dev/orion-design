// Suggestions while typing. Used by every search field.
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpLeft, Search as Glass, X } from 'lucide-react';
import { IconButton } from '../ui/basics.jsx';
import { Screen } from '../ui/chrome.jsx';
import { useNav } from '../nav/navigation.jsx';
import { useStore } from '../store.jsx';
import { MODULES } from '../data/modules.js';

const DEEP = ['harborlane.example', 'harborlane-login.example', 'harbor lane freight', 'harborview clinic', 'harborstone.example', 'harborlite.example'];
const IOC = ['harborlane.example', 'd.okafor@harborlane.example', '203.0.113.114', 'harborlaine.example'];

export default function Search({ scope }) {
  const nav = useNav();
  const { query, search } = useStore();
  const [q, setQ] = useState(query[scope] || '');
  const input = useRef(null);
  useEffect(() => { input.current?.focus(); input.current?.select(); }, []);

  const all = scope === 'deep' ? DEEP : scope === 'ioc' ? IOC : MODULES[scope].suggest;
  const needle = q.trim().toLowerCase();
  const list = all.filter((v) => v.toLowerCase().includes(needle));
  const go = (v) => {
    const text = v.trim();
    if (!text) return;
    input.current?.blur();
    search(scope, text);
    // Deep Search and IOC open their results. Modules go back to the list they came from.
    if (scope === 'deep') nav.land('/results'); else if (scope === 'ioc') nav.land('/ioc/results'); else nav.back();
  };
  const bold = (v) => { const at = v.toLowerCase().indexOf(needle); return needle && at >= 0 ? <>{v.slice(0, at)}<b>{v.slice(at, at + needle.length)}</b>{v.slice(at + needle.length)}</> : v; };
  return (
    <Screen>
      <form className="search-page" action="." onSubmit={(e) => { e.preventDefault(); go(q); }}>
        <IconButton label="Back" onClick={nav.back}><ArrowLeft size={23} strokeWidth={1.75} /></IconButton>
        <div className="search focus"><Glass size={20} strokeWidth={2} /><input ref={input} type="search" enterKeyHint="search" aria-label="Search" placeholder={scope === 'deep' ? 'Company, domain, person, CVE…' : scope === 'ioc' ? 'Email, domain, IP or hash' : MODULES[scope].ph} value={q} onChange={(e) => setQ(e.target.value)} autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck="false" />{q && <IconButton label="Clear" className="search-x" onClick={() => { setQ(''); input.current.focus(); }}><X size={17} strokeWidth={2} /></IconButton>}</div>
      </form>
      <div className="suggest">
        {!needle && <h2>Try one of these</h2>}
        {(list.length ? list : [q.trim()]).map((v) => <button key={v} type="button" onClick={() => go(v)}><Glass size={19} strokeWidth={1.75} /><span className="grow">{bold(v)}</span><ArrowUpLeft size={18} strokeWidth={1.75} /></button>)}
      </div>
    </Screen>
  );
}
