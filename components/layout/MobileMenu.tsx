"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen dark green menu for screens below lg.
 * Native modal <dialog>: the page behind is inert, Escape closes it and focus
 * returns to the menu button. Tab and Shift+Tab cycle inside the menu. Page
 * scroll is locked while open and released synchronously on close, so a tapped
 * anchor link can scroll to its section. Tapping a link, the close button or
 * the empty panel closes the menu.
 */
export function MobileMenu({
  label,
  openLabel,
  closeLabel,
  header,
  children,
}: {
  label: string;
  openLabel: string;
  closeLabel: string;
  header: ReactNode;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef("");
  const [open, setOpen] = useState(false);

  const close = useCallback(() => dialogRef.current?.close(), []);

  const show = () => {
    const root = document.documentElement;
    previousOverflow.current = root.style.overflow;
    root.style.overflow = "hidden";
    dialogRef.current?.showModal();
    setOpen(true);
  };

  const onClose = () => {
    document.documentElement.style.overflow = previousOverflow.current;
    setOpen(false);
  };

  // Close if the window grows to the desktop layout while the menu is open.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => desktop.matches && close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [open, close]);

  const trapFocus = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label={openLabel}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={show}
        className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-full text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow lg:hidden"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 7h18M3 12h18M3 17h18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label={label}
        onClose={onClose}
        onKeyDown={trapFocus}
        onClick={(event) => {
          const target = event.target as Element;
          if (target === event.currentTarget || target.closest("a")) close();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-green-700 p-0 text-white backdrop:bg-green-700 lg:hidden"
      >
        <div className="flex min-h-full flex-col pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]">
          <div className="flex h-16 items-center justify-between px-5 md:px-10">
            {header}
            <button
              type="button"
              aria-label={closeLabel}
              onClick={close}
              className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-full text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
