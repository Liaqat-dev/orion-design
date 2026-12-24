import { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, UserRound } from 'lucide-react';
import { Button, Loader, World } from '../ui/basics.jsx';
import { Field } from '../ui/fields.jsx';
import { Screen } from '../ui/chrome.jsx';
import { useNav } from '../nav/navigation.jsx';
import { NOT_HERE, useStore } from '../store.jsx';

export default function Login() {
  const nav = useNav();
  const { set, say } = useStore();
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const enter = (e) => {
    e.preventDefault();
    document.activeElement?.blur();
    setBusy(true);
    setTimeout(() => { set({ signedIn: true }); nav.reset('/home'); }, 700);
  };
  const later = () => say(NOT_HERE);
  return (
    <Screen bar="#E7EEF8" className="login">
      <div className="login-map"><div className="login-brand"><img src="/wordmark.svg" width="184" height="33" alt="Orion Intelligence" /></div><World /></div>
      <motion.form className="login-sheet" onSubmit={enter} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 32 }}>
        <h1>Sign in</h1><p className="lead">See what leaked and who took it.</p>
        <Field label="Email or username" hideLabel icon={<UserRound size={20} strokeWidth={1.75} />} placeholder="Email or username" autoCapitalize="off" autoComplete="off" />
        <Field label="Password" hideLabel icon={<Lock size={20} strokeWidth={1.75} />} placeholder="Password" type={show ? 'text' : 'password'} autoComplete="off" trail={<button type="button" className="text-btn" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>} />
        <div className="line spread"><button type="button" className="text-btn" onClick={later}>Forgot password?</button><button type="button" className="text-btn" onClick={later}>Create an account</button></div>
        <Button type="submit" className="btn-56" disabled={busy}>{busy ? <Loader /> : 'Sign in'}</Button>
        <p className="login-note">This is a design preview. Leave both boxes empty and tap Sign in. Nothing is sent.</p>
        <div className="login-foot"><button type="button" onClick={later}>Terms</button><button type="button" onClick={later}>Privacy</button><span>© 2026 Orion Intelligence</span></div>
      </motion.form>
    </Screen>
  );
}
