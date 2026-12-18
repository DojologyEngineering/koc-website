"use client";

import clsx from "clsx";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Tab = { id: string; name: string; secondaryName: string; secondaryLang: "en" | "km" };

/**
 * Accessible tabs (WAI-ARIA tabs pattern, automatic activation).
 * Below lg the tablist is a horizontal swipeable row of pills; from lg it is
 * the vertical list from the design. All panels are server-rendered and stay
 * in the HTML; inactive ones are hidden with visibility and inert. A panel nobody has opened
 * yet is display: none, so its photos are not downloaded until the visitor hovers, focuses or
 * taps its tab; it then fades in from opacity 0 (@starting-style).
 * Swiping the pill row only scrolls; a tap (click) changes the tab.
 */
export function ProductTabs({
  label,
  intro,
  tabs,
  panels,
}: {
  label: string;
  intro: ReactNode;
  tabs: Tab[];
  panels: ReactNode[];
}) {
  const [active, setActive] = useState(0);
  // Panels whose photos may load: the first one, plus any tab the visitor has shown interest in.
  const [warm, setWarm] = useState<ReadonlySet<number>>(() => new Set([0]));
  const warmUp = (index: number) =>
    setWarm((current) => (current.has(index) ? current : new Set(current).add(index)));
  const [vertical, setVertical] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const update = () => setVertical(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const select = (index: number, focus = false) => {
    warmUp(index);
    setActive(index);
    const tab = tabRefs.current[index];
    if (focus && tab) {
      tab.focus();
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = tabs.length - 1;
    const next: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (event.key in next) {
      event.preventDefault();
      select(next[event.key], true);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row lg:items-start lg:gap-[72px]">
      <div className="min-w-0 lg:sticky lg:top-[120px] lg:flex-[0.8_1_0]">
        {intro}

        <div className="relative -mx-5 mt-8 md:-mx-10 lg:mx-0 lg:mt-11">
          <div
            role="tablist"
            aria-label={label}
            aria-orientation={vertical ? "vertical" : "horizontal"}
            onKeyDown={onKeyDown}
            className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-2 overflow-x-auto px-5 pb-1 md:scroll-px-10 md:px-10 lg:snap-none lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:px-0 lg:pb-0"
          >
            {tabs.map((tab, i) => {
              const selected = i === active;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  onPointerEnter={() => warmUp(i)}
                  onFocus={() => warmUp(i)}
                  className={clsx(
                    "flex-none cursor-pointer snap-start text-left",
                    "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-green-700",
                    // Phones and tablets: pill
                    "inline-flex min-h-11 items-center rounded-full border px-5 text-[15px] transition-colors duration-300",
                    selected
                      ? "border-green-700 bg-green-700 text-white"
                      : "border-line bg-transparent text-ink",
                    // Desktop: vertical list row
                    "lg:flex lg:items-baseline lg:gap-[18px] lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:bg-transparent lg:px-0 lg:py-5 lg:transition-[color,padding] lg:duration-[450ms] lg:hover:pl-3 lg:hover:text-green-700",
                    selected ? "lg:text-green-700" : "lg:text-inactive",
                  )}
                >
                  <span className="hidden w-[22px] text-xs font-semibold lg:inline">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={clsx(
                      "lg:flex-auto lg:text-2xl lg:tracking-[-0.02em]",
                      selected ? "lg:font-medium" : "lg:font-light",
                    )}
                  >
                    {tab.name}
                  </span>
                  <span
                    lang={tab.secondaryLang}
                    className={clsx(
                      "hidden text-[15px] font-light lg:inline",
                      tab.secondaryLang === "km" && "font-khmer",
                    )}
                  >
                    {tab.secondaryName}
                  </span>
                </button>
              );
            })}
          </div>
          {/* Fade at the right edge hints that the pill row scrolls. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-sand to-transparent lg:hidden"
          />
        </div>
      </div>

      <div className="relative mt-8 min-w-0 lg:mt-0 lg:flex-[1.2_1_0]">
        {panels.map((panel, i) => {
          const selected = i === active;
          return (
            <div
              key={tabs[i].id}
              role="tabpanel"
              id={`panel-${tabs[i].id}`}
              aria-labelledby={`tab-${tabs[i].id}`}
              data-active={selected}
              inert={!selected}
              className={clsx(
                "group transition-[opacity,visibility] duration-[800ms]",
                selected
                  ? "relative opacity-100 starting:opacity-0"
                  : "invisible absolute inset-x-0 top-0 opacity-0",
                !selected && !warm.has(i) && "hidden",
              )}
            >
              {panel}
            </div>
          );
        })}
      </div>
    </div>
  );
}
