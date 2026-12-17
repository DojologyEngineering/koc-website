"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll reveals for every [data-reveal] element on the page.
 * The server HTML is fully visible; only after hydration does this add
 * .reveal-ready to <html>, which hides elements that are still below the
 * viewport until they scroll in. Elements already on screen are marked
 * revealed first, so nothing above the fold flickers.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"),
    );
    const viewportBottom = window.innerHeight;
    for (const el of elements) {
      if (el.getBoundingClientRect().top < viewportBottom) {
        el.setAttribute("data-revealed", "");
      }
    }
    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    for (const el of elements) {
      if (!el.hasAttribute("data-revealed")) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
