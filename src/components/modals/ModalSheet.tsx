import React, { useEffect, useRef } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { X } from 'lucide-react';
import { spring } from '../common/ui';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface ModalSheetProps {
  open: boolean;
  onClose: () => void;
  /** id of the element that names the dialog */
  labelledBy: string;
  closeLabel?: string;
  /** max-width class */
  width?: string;
  header: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * White rounded sheet shared by the site modals: dim scrim, spring in/out (no bounce), Escape and scrim click close,
 * focus moves to the close button and stays inside, page scroll is locked. The body scrolls inside 100dvh.
 * Content is kept on screen while it animates out (AnimatePresence holds the last render), so callers can pass `open={!!item}`.
 */
export const ModalSheet: React.FC<ModalSheetProps> = ({
  open,
  onClose,
  labelledBy,
  closeLabel = 'Close',
  width = 'max-w-3xl',
  header,
  footer,
  children,
}) => {
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      const sheet = sheetRef.current;
      if (e.key !== 'Tab' || !sheet) return;
      const items = sheet.querySelectorAll<HTMLElement>(FOCUSABLE);
      const first = items[0];
      const last = items[items.length - 1];
      if (!sheet.contains(document.activeElement)) {
        e.preventDefault();
        first?.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // Capture phase: still fires if a widget stops keydown propagation.
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = overflow;
      previous?.focus?.({ preventScroll: true });
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#0B1A33]/45 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          >
            <motion.div
              ref={sheetRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={labelledBy}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={spring}
              className={`relative w-full ${width} max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] flex flex-col overflow-hidden rounded-[28px] bg-white text-slate-900 shadow-[0_40px_90px_-30px_rgba(11,26,51,0.55)]`}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full border border-[#0596D9]/60 bg-white text-[#027DBC] flex items-center justify-center hover:bg-[#F0F9FF] active:scale-95 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative shrink-0 min-h-[76px] pl-5 sm:pl-8 pr-20 pt-5 pb-4 border-b border-slate-100">{header}</div>
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-8 py-6 sm:py-8">{children}</div>
              {footer && <div className="shrink-0 px-5 sm:px-8 py-4 border-t border-[#E0F2FE] bg-[#F5FBFF]">{footer}</div>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
};

/** Small uppercase label used in sheet headers and section titles. */
export const sheetLabel = 'text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500';
