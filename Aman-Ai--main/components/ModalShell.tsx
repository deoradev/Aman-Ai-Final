import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

/**
 * Shared modal shell — every popup in Aman renders through this.
 *
 * Why a portal: page wrappers use transform animations (aman-lang-enter),
 * which create a containing block that traps `position: fixed` descendants
 * at the top of the page. Portalling to <body> guarantees the overlay is
 * centred in the *viewport* no matter how far the user has scrolled —
 * the old behaviour blurred the screen while the popup sat at page top.
 *
 * Behaviour: viewport-centred (items-center), body scroll locked while
 * open, backdrop tap + Escape close, first input (or first control)
 * focused, focus restored on close, Tab trapped inside, panel scrolls
 * internally on small screens, safe-area padding for iPhone.
 */

let openCount = 0;
let prevOverflow = '';

interface ModalShellProps {
  onClose?: () => void;
  labelledBy?: string;
  role?: 'dialog' | 'alertdialog';
  /** Tailwind z-index class for the overlay. */
  zClass?: string;
  /** Backdrop colour/blur classes. */
  backdropClass?: string;
  /** Classes for the panel (width, colours, radius...). */
  panelClassName?: string;
  closeOnBackdrop?: boolean;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({
  onClose,
  labelledBy,
  role = 'dialog',
  zClass = 'z-[100]',
  backdropClass = 'bg-black/60 backdrop-blur-sm',
  panelClassName = '',
  closeOnBackdrop = true,
  children,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  // Lock body scroll while any modal is open (ref-counted for nesting).
  useEffect(() => {
    if (openCount === 0) {
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    openCount += 1;
    return () => {
      openCount -= 1;
      if (openCount === 0) document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Escape to close.
  useEffect(() => {
    if (!onClose) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Focus first input (else first control, else panel); restore on close.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const target =
      panel.querySelector<HTMLElement>('input, textarea, select') ||
      panel.querySelector<HTMLElement>('button, a[href], [tabindex]') ||
      panel;
    // Defer so the enter animation / mobile keyboard behave.
    const id = window.setTimeout(() => target.focus({ preventScroll: true }), 50);
    return () => {
      window.clearTimeout(id);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, []);

  // Keep Tab inside the panel.
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab' || !panelRef.current) return;
    const focusables: HTMLElement[] = Array.from(
      panelRef.current.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])'
      ) as unknown as HTMLElement[]
    ).filter((el) => el.offsetParent !== null);
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <div
      className={`fixed inset-0 ${zClass} ${backdropClass} flex items-center justify-center overflow-y-auto overscroll-contain`}
      style={{
        paddingTop: 'calc(1rem + env(safe-area-inset-top))',
        paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))',
        paddingLeft: 'calc(1rem + env(safe-area-inset-left))',
        paddingRight: 'calc(1rem + env(safe-area-inset-right))',
      }}
      role={role}
      aria-modal="true"
      aria-labelledby={labelledBy}
      onMouseDown={(e) => {
        if (closeOnBackdrop && onClose && e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className={`m-auto w-full max-h-full overflow-y-auto overscroll-contain outline-none animate-enter ${panelClassName}`}
      >
        {children}
      </div>
    </div>,
    document.body
  );
};

export default ModalShell;
