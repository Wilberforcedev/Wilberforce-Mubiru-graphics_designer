import { useEffect, type RefObject } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Autofocus lands inside the dialog before effects run, so the trigger has to be
// recorded continuously from focus events outside any [role="dialog"].
let lastFocusedOutsideDialog: HTMLElement | null = null;

if (typeof document !== 'undefined') {
  document.addEventListener(
    'focusin',
    (event) => {
      const target = event.target as HTMLElement;
      if (!target.closest('[role="dialog"]')) lastFocusedOutsideDialog = target;
    },
    true
  );
}

/**
 * Keeps Tab focus inside an open dialog and returns focus to the trigger on close.
 * The dialog element must carry ref={panelRef}.
 */
export function useDialogFocus(isOpen: boolean, panelRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!isOpen) return;
    const panel = panelRef.current;
    if (!panel) return;
    const restoreTo = lastFocusedOutsideDialog;

    const focusableItems = () =>
      Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null
      );

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const items = focusableItems();
      if (items.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || !panel.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !panel.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      restoreTo?.focus();
    };
  }, [isOpen, panelRef]);
}