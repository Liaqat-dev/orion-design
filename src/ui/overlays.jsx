import { AnimatePresence, motion, useDragControls } from 'motion/react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { Button, IconButton } from './basics.jsx';
import { useStore } from '../store.jsx';

const EASE = [0.32, 0.72, 0, 1];
const spring = { type: 'spring', stiffness: 420, damping: 42, mass: 0.9 };
const inFrame = (node) => createPortal(node, document.getElementById('over'));
const Shade = ({ onClick }) => <motion.div className="shade" onClick={onClick} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.24 }} />;

// keep the field you are typing in above the keyboard
const showField = (e) => { const el = e.target; if (el.tagName === 'INPUT') setTimeout(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }), 320); };

// slides up from the bottom. Drag its top part down to close
export function Sheet({ ov, title, over, footer, children }) {
  const drag = useDragControls();
  return inFrame(
    <AnimatePresence>
      {ov.open && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={over ? `${over}, ${title}` : title}>
          <Shade onClick={ov.hide} />
          <motion.div className="sheet" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%', transition: { duration: 0.26, ease: EASE } }} transition={spring}
            drag="y" dragListener={false} dragControls={drag} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 1 }}
            onDragEnd={(_, i) => (i.offset.y > 110 || i.velocity.y > 600) && ov.hide()}>
            <div className="sheet-head" onPointerDown={(e) => drag.start(e)}>
              <span className="grab" />
              <div className="grow">{over && <small>{over}</small>}<h2>{title}</h2></div>
              <IconButton label="Close" onClick={ov.hide} onPointerDown={(e) => e.stopPropagation()}><X size={24} strokeWidth={1.75} /></IconButton>
            </div>
            <div className="sheet-body" onFocus={showField}>{children}</div>
            {footer && <div className="sheet-foot">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
  );
}

export function Dialog({ ov, title, children, action, danger, onAction }) {
  return inFrame(
    <AnimatePresence>
      {ov.open && (
        <div className="overlay middle" role="alertdialog" aria-modal="true" aria-label={title}>
          <Shade onClick={ov.hide} />
          <motion.div className="dialog" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.14 } }} transition={spring}>
            <h2>{title}</h2><p>{children}</p>
            <div className="pair"><Button kind="secondary" onClick={ov.hide}>Cancel</Button><Button kind={danger ? 'red' : 'primary'} onClick={onAction}>{action}</Button></div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
  );
}

// the side menu. Swipe it left to close
export function Drawer({ ov, children }) {
  return inFrame(
    <AnimatePresence>
      {ov.open && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Menu">
          <Shade onClick={ov.hide} />
          <motion.nav className="drawer" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%', transition: { duration: 0.24, ease: EASE } }} transition={spring}
            drag="x" dragDirectionLock dragConstraints={{ left: 0, right: 0 }} dragElastic={{ left: 1, right: 0 }}
            onDragEnd={(_, i) => (i.offset.x < -80 || i.velocity.x < -500) && ov.hide()}>
            {children}
          </motion.nav>
        </div>
      )}
    </AnimatePresence>,
  );
}

export function Toast() {
  const { toast } = useStore();
  return (
    <div className="toast-area" role="status">
      <AnimatePresence mode="wait">
        {toast && <motion.div key={toast.id} className="toast" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.18 }}>{toast.text}</motion.div>}
      </AnimatePresence>
    </div>
  );
}
