import { useMemo } from 'react';
import { MotionConfig } from 'motion/react';
import { Navigator } from './nav/navigation.jsx';
import { StoreProvider, useStore } from './store.jsx';
import { Toast } from './ui/overlays.jsx';
import { MODULES } from './data/modules.js';
import Login from './screens/Login.jsx';
import Home from './screens/Home.jsx';
import Search from './screens/Search.jsx';
import Results from './screens/Results.jsx';
import Group from './screens/Group.jsx';
import Ioc from './screens/Ioc.jsx';
import Module from './screens/Module.jsx';
import Report from './screens/Report.jsx';
import Account from './screens/Account.jsx';
import Designs from './screens/Designs.jsx';
import Tab from './screens/Tab.jsx';
import { StateList, StateScreen } from './screens/States.jsx';

function render(path) {
  const [, page, a, b] = path.split('?')[0].split('/');
  switch (page) {
    case 'login': return <Login />;
    case 'search': return a === 'deep' || a === 'ioc' || MODULES[a] ? <Search scope={a} /> : <Home />;
    case 'results': return <Results />;
    case 'group': return <Group id={a} />;
    case 'ioc': return a === 'results' ? <Ioc /> : <Home mode="ioc" />;
    case 'module': return MODULES[a] ? <Module key={a} id={a} /> : <Home />;
    case 'report': return <Report kind={a} id={b} />;
    case 'account': return <Account />;
    case 'designs': return <Designs start={a === 'cards' ? 'Cards' : 'Home'} />;
    case 'screens': return <StateList />;
    case 'screen': return <StateScreen key={a} id={a} />;
    case 'tab': return <Tab id={a} />;
    default: return <Home />;
  }
}

function Shell() {
  const { signedIn } = useStore();
  // where to start: sign in, or Home with the linked screen on top of it
  const first = useMemo(() => {
    if (!signedIn) return ['/login'];
    const p = location.pathname;
    return ['/', '/home', '/login'].includes(p) ? ['/home'] : ['/home', p];
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Navigator first={first} home="/home" render={render} />
      <Toast />
    </>
  );
}
export default () => <MotionConfig reducedMotion="user"><StoreProvider><Shell /></StoreProvider></MotionConfig>;
