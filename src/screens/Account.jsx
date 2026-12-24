import { BadgeCheck, ChevronRight, LogOut } from 'lucide-react';
import { Button, cx, Dot } from '../ui/basics.jsx';
import { Toggle } from '../ui/fields.jsx';
import { Dialog } from '../ui/overlays.jsx';
import { Screen, Top } from '../ui/chrome.jsx';
import { useNav, useOverlay } from '../nav/navigation.jsx';
import { NOT_HERE, useStore } from '../store.jsx';

const PEOPLE = {
  member: { user: 'n.harlow', role: 'Member', since: '4 March 2026', lic: ['OSINT advanced', 'Social mapper', 'Maintainer'], tfa: 'Enabled', del: true },
  admin: { user: 'orion.admin', role: 'Admin', since: '12 January 2026', lic: ['Enterprise'], tfa: 'Not enabled' },
  demo: { user: 'demo', role: 'Demo', lic: [], tfa: 'Not available' },
};
const Row = ({ children, value, sub, danger, plain, right, ...p }) => {
  const T = plain ? 'div' : 'button';
  return <T className={cx('set-row', danger && 'danger')} type={plain ? undefined : 'button'} {...p}><span className="grow">{children}{sub && <small>{sub}</small>}</span>{value && <em>{value}</em>}{right}{!plain && <ChevronRight size={19} strokeWidth={2} />}</T>;
};
const Sec = ({ title, children }) => <section className="set-group"><h2>{title}</h2>{children}</section>;

export default function Account({ who = 'member', asPage }) {
  const p = PEOPLE[who];
  const nav = useNav();
  const { say, set, visible, home, cards } = useStore();
  const out = useOverlay();
  const later = () => say(NOT_HERE);
  return (
    <Screen dock={asPage ? undefined : 'Account'}>
      {asPage && <Top title="Account" back small />}
      <div className={cx('acct', asPage && 'under-top')}>
        <h1>{p.user}</h1>
        <div className="acct-line"><span>{p.role}, active</span>{p.since ? <span><BadgeCheck size={18} strokeWidth={2} />Verified {p.since}</span> : <span>Not verified</span>}</div>
        <h2>Licences</h2>
        {p.lic.length ? <div className="tickets">{p.lic.map((l) => <span key={l}>{l}</span>)}</div> : <p>None. Ask your administrator to add one.</p>}
      </div>
      <Sec title="Design preview">
        <Row value={home} onClick={() => nav.push('/designs', 'modal')}>Home design</Row>
        <Row value={cards} onClick={() => nav.push('/designs/cards', 'modal')}>Card design</Row>
        <Row onClick={() => nav.push('/screens')}>Waiting, empty and error screens</Row>
        <Row plain value={__VERSION__}>Preview version</Row>
      </Sec>
      <Sec title="Account and security">
        <Row onClick={later}>Recovery Key</Row><Row onClick={later}>Update Password</Row>
        <Row onClick={later} value={p.tfa === 'Enabled' ? <><Dot kind="Active" />Enabled</> : p.tfa}>2FA</Row>
        {p.del && <Row danger onClick={later}>Delete Account</Row>}
      </Sec>
      <Sec title="Preferences">
        <Row value="Light" onClick={later}>Theme</Row>
        <Row plain sub={visible ? 'Visible to other users' : 'Hidden from other users'} right={<Toggle label="Profile visibility" value={visible} onChange={(v) => set({ visible: v })} />}>Profile visibility</Row>
      </Sec>
      <Sec title="About"><Row plain value="1.0.3.31">App version</Row><Row onClick={later}>Terms of Service</Row><Row onClick={later}>Privacy Policy</Row></Sec>
      <div className="signout"><Button kind="danger" onClick={out.show}><LogOut size={18} strokeWidth={1.75} />Sign out</Button><small>Copyright © 2026. Powered by Orion Intelligence</small></div>
      <Dialog ov={out} title="Sign out?" action="Sign out" danger onAction={() => { set({ signedIn: false }); nav.reset('/login'); }}>You’ll need your password to sign in again.</Dialog>
    </Screen>
  );
}
