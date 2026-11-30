import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { overlayFade, modalCard } from '../../lib/motion';

const CARD = 'bg-white rounded-xl w-full shadow-xl border border-slate-200';

/**
 * Overlay + card used by every dialog.
 *
 * `onClose` is called on Escape (unless closeOnEscape is false) and, with
 * closeOnBackdrop, when the dimmed area itself is clicked. `plain` skips the
 * default card styling for callers that bring their own.
 */
export default function Modal({
  children,
  onClose,
  closeOnEscape = true,
  closeOnBackdrop = false,
  animated = true,
  plain = false,
  className = '',
  layer = 'z-50',
  backdrop = 'bg-slate-900/60',
  role = 'dialog',
  labelledBy,
  label,
}) {
  useEffect(() => {
    if (!onClose || !closeOnEscape) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, closeOnEscape]);

  const Overlay = animated ? motion.div : 'div';
  const Card = animated ? motion.div : 'div';

  return (
    <Overlay
      className={`fixed inset-0 ${layer} ${backdrop} flex items-center justify-center p-4`}
      // mousedown, so a text selection dragged out of the card doesn't close it
      onMouseDown={closeOnBackdrop ? (e) => e.target === e.currentTarget && onClose?.() : undefined}
      {...(animated ? overlayFade : {})}
    >
      <Card
        role={role}
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-label={label}
        className={plain ? className : `${CARD} ${className}`}
        {...(animated ? modalCard : {})}
      >
        {children}
      </Card>
    </Overlay>
  );
}
