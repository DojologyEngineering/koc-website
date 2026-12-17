"use client";

import { useEffect } from "react";

/**
 * Next.js ignores a link to the address the page is already on, so after one click on
 * "#contact" every later click on a "#contact" link (nav, mobile menu, hero buttons) did
 * nothing. This scrolls to the section in that case. scrollIntoView keeps the CSS
 * scroll-behavior (smooth, off with reduced motion) and the sticky-nav scroll-margin-top.
 */
export function SameHashScroll() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash ||
        url.hash !== window.location.hash
      ) {
        return;
      }
      const section = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!section) return;
      event.preventDefault();
      // Let a closing menu release the scroll lock first.
      requestAnimationFrame(() => section.scrollIntoView());
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
