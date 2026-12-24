import { Button, Notice, World } from '../ui/basics.jsx';
import { Screen, Top } from '../ui/chrome.jsx';
import { useNav } from '../nav/navigation.jsx';

export default function Locked({ name, needs }) {
  const nav = useNav();
  return (
    <Screen bar="#E7EEF8">
      <div className="map-head"><Top title={name} tone="on-map" /><World fill={0} /></div>
      <div className="up"><Notice title={`${name} isn’t in your licence`} actions={<Button onClick={() => nav.jump('/home')}>Go to Deep Search</Button>}>{needs ? `It comes with ${needs}.` : 'It comes with Social mapper, OSINT advanced or Enterprise.'} Ask your administrator to change your licences.</Notice></div>
    </Screen>
  );
}
