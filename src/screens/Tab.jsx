// Dock tabs that have no design yet.
import { Notice, World } from '../ui/basics.jsx';
import { Screen, Top } from '../ui/chrome.jsx';
export default function Tab({ id }) {
  const name = { intelligence: 'Intelligence', vault: 'Vault', notifications: 'Notifications' }[id] || 'Home';
  return <Screen bar="#E7EEF8" dock={name}><div className="map-head"><Top title={name} tone="on-map" current="" /><World fill={0} /></div><div className="up"><Notice title={`${name} isn’t designed yet`}>This tab is outside the screens in this preview.</Notice></div></Screen>;
}
