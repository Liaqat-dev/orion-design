// Android can show its own install box. iPhones need the Share menu, so we only explain it there.
import { useEffect, useState } from 'react';
let offer = null;
const tell = new Set();
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); offer = e; tell.forEach((f) => f()); });
addEventListener('appinstalled', () => { offer = null; tell.forEach((f) => f()); });
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const iPhone = () => /iPhone|iPad|iPod/.test(navigator.userAgent);
export function useInstall() {
  const [, redraw] = useState(0);
  useEffect(() => { const f = () => redraw((n) => n + 1); tell.add(f); return () => tell.delete(f); }, []);
  return { can: !!offer && !standalone(), ios: iPhone() && !standalone(), ask: async () => { const o = offer; offer = null; await o?.prompt(); tell.forEach((f) => f()); } };
}
